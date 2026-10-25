#!/usr/bin/env python3
"""Report and remove embedded metadata from your own files.

Images are rewritten by container surgery, never re-encoded: the compressed
image data (JPEG entropy segments, PNG IDAT, WebP VP8/VP8L, GIF LZW blocks)
is copied through byte for byte, so there is no quality loss. Only metadata
containers are dropped. A self-check confirms the image payload is identical
before the result is written.

Supported:
  JPEG   drops EXIF, XMP, IPTC/Photoshop, comments; keeps JFIF density,
         the ICC colour profile and the Adobe colour-transform marker
  PNG    drops tEXt/zTXt/iTXt, eXIf, tIME; keeps colour and timing chunks
  WebP   drops EXIF and XMP chunks and clears the matching VP8X flags
  GIF    drops comment and application extensions, keeps the loop extension
  DOCX   blanks author, last-editor, company and revision count in docProps,
  XLSX   drops the embedded thumbnail, and with --deep anonymises tracked-
  PPTX   change and comment author names and removes Word rsid fingerprints
  ODT    blanks the creator and editing statistics in meta.xml
  TIFF   reported only; IFD rewriting is not implemented
  PDF    reported always, stripped when the optional pikepdf module is present

Colour profiles are kept by default because removing them shifts how an image
renders. Pass --strip-icc if you want them gone too.
"""

from __future__ import annotations

import argparse
import re
import shutil
import sys
import zipfile
from pathlib import Path

# ---------------------------------------------------------------- JPEG

JPEG_STANDALONE = {0x01, 0xD8, 0xD9} | set(range(0xD0, 0xD8))

# APP segments worth keeping: these carry rendering information, not identity.
JPEG_KEEP_APP = {
    0xE0: (b"JFIF\x00", b"JFXX\x00"),      # pixel density
    0xE2: (b"ICC_PROFILE\x00",),           # colour profile
    0xEE: (b"Adobe",),                     # CMYK/YCCK colour transform
}


def jpeg_segment_label(marker: int, payload: bytes) -> str:
    head = payload[:32]
    if marker == 0xFE:
        return "comment"
    if marker == 0xE1:
        if head.startswith(b"Exif\x00"):
            return "APP1 Exif"
        if head.startswith(b"http://ns.adobe.com/xap/"):
            return "APP1 XMP"
        return "APP1"
    if marker == 0xED:
        return "APP13 Photoshop/IPTC"
    if marker == 0xE2 and head.startswith(b"ICC_PROFILE\x00"):
        return "APP2 ICC profile"
    return f"APP{marker - 0xE0}"


def strip_jpeg(data: bytes, opts) -> tuple[bytes, list[str], bytes]:
    """Return (new_bytes, dropped_labels, payload_fingerprint)."""
    out = bytearray(data[:2])
    dropped: list[str] = []
    pos = 2

    while pos < len(data) - 1:
        if data[pos] != 0xFF:
            raise ValueError(f"bad JPEG structure at byte {pos}")
        marker = data[pos + 1]

        if marker in JPEG_STANDALONE:
            out += data[pos : pos + 2]
            pos += 2
            continue

        length = int.from_bytes(data[pos + 2 : pos + 4], "big")
        if length < 2:
            raise ValueError(f"bad JPEG segment length at byte {pos}")
        segment = data[pos : pos + 2 + length]
        payload = segment[4:]

        if marker == 0xDA:
            # Start of scan: the rest of the file is compressed image data.
            out += data[pos:]
            return bytes(out), dropped, data[pos:]

        keep = True
        if marker == 0xFE:
            keep = False
        elif 0xE0 <= marker <= 0xEF:
            allowed = JPEG_KEEP_APP.get(marker)
            keep = bool(allowed) and payload.startswith(allowed)
            if keep and marker == 0xE2 and opts.strip_icc:
                keep = False
        if keep:
            out += segment
        else:
            dropped.append(f"{jpeg_segment_label(marker, payload)} ({length} bytes)")
        pos += 2 + length

    return bytes(out), dropped, b""


# ---------------------------------------------------------------- PNG

PNG_KEEP = {
    b"IHDR", b"PLTE", b"IDAT", b"IEND", b"tRNS", b"gAMA", b"cHRM", b"sRGB",
    b"sBIT", b"bKGD", b"pHYs", b"hIST", b"acTL", b"fcTL", b"fdAT", b"cICP",
    b"mDCv", b"cLLi", b"iCCP",
}
PNG_LABELS = {
    b"tEXt": "text chunk",
    b"zTXt": "compressed text chunk",
    b"iTXt": "international text chunk (often XMP)",
    b"eXIf": "EXIF chunk",
    b"tIME": "last-modified timestamp",
    b"iCCP": "ICC profile",
}


def strip_png(data: bytes, opts) -> tuple[bytes, list[str], bytes]:
    out = bytearray(data[:8])
    dropped: list[str] = []
    payload = bytearray()
    pos = 8

    while pos + 8 <= len(data):
        length = int.from_bytes(data[pos : pos + 4], "big")
        ctype = data[pos + 4 : pos + 8]
        chunk = data[pos : pos + 12 + length]
        if len(chunk) < 12 + length:
            raise ValueError("truncated PNG chunk")

        keep = ctype in PNG_KEEP
        if ctype == b"iCCP" and opts.strip_icc:
            keep = False
        if not keep and ctype[0:1].isupper():
            # An unknown critical chunk: keep it rather than break the file.
            keep = True

        if keep:
            out += chunk
            if ctype in (b"IDAT", b"fdAT"):
                payload += chunk
        else:
            label = PNG_LABELS.get(ctype, ctype.decode("latin-1"))
            dropped.append(f"{label} ({length} bytes)")

        pos += 12 + length
        if ctype == b"IEND":
            break

    return bytes(out), dropped, bytes(payload)


# ---------------------------------------------------------------- WebP

WEBP_DROP = {b"EXIF": "EXIF chunk", b"XMP ": "XMP chunk"}
# VP8X feature flag bits, first byte of the VP8X payload.
VP8X_FLAGS = {b"ICCP": 0x20, b"EXIF": 0x08, b"XMP ": 0x04}


def strip_webp(data: bytes, opts) -> tuple[bytes, list[str], bytes]:
    if data[8:12] != b"WEBP":
        raise ValueError("not a WebP file")
    chunks: list[tuple[bytes, bytes]] = []
    dropped: list[str] = []
    payload = bytearray()
    cleared = 0
    pos = 12

    while pos + 8 <= len(data):
        fourcc = data[pos : pos + 4]
        size = int.from_bytes(data[pos + 4 : pos + 8], "little")
        body = data[pos + 8 : pos + 8 + size]
        pos += 8 + size + (size & 1)

        drop = fourcc in WEBP_DROP or (fourcc == b"ICCP" and opts.strip_icc)
        if drop:
            name = WEBP_DROP.get(fourcc, "ICC profile")
            dropped.append(f"{name} ({size} bytes)")
            cleared |= VP8X_FLAGS.get(fourcc, 0)
            continue
        chunks.append((fourcc, body))
        if fourcc in (b"VP8 ", b"VP8L", b"ALPH", b"ANMF"):
            payload += body

    out = bytearray(b"RIFF\x00\x00\x00\x00WEBP")
    for fourcc, body in chunks:
        if fourcc == b"VP8X" and cleared and body:
            body = bytes([body[0] & ~cleared]) + body[1:]
        out += fourcc + len(body).to_bytes(4, "little") + body
        if len(body) & 1:
            out += b"\x00"
    out[4:8] = (len(out) - 8).to_bytes(4, "little")
    return bytes(out), dropped, bytes(payload)


# ---------------------------------------------------------------- GIF


def _gif_subblocks(data: bytes, pos: int) -> int:
    """Skip a chain of length-prefixed sub-blocks, return the position after."""
    while pos < len(data) and data[pos]:
        pos += 1 + data[pos]
    return pos + 1


def strip_gif(data: bytes, opts) -> tuple[bytes, list[str], bytes]:
    out = bytearray(data[:13])
    dropped: list[str] = []
    payload = bytearray()
    flags = data[10]
    pos = 13
    if flags & 0x80:                      # global colour table
        size = 3 * (2 ** ((flags & 0x07) + 1))
        out += data[pos : pos + size]
        pos += size

    while pos < len(data):
        block = data[pos]
        if block == 0x3B:                 # trailer
            out += b"\x3b"
            break
        if block == 0x21:                 # extension
            label = data[pos + 1]
            end = _gif_subblocks(data, pos + 2)
            body = data[pos:end]
            is_loop = label == 0xFF and body[3:14] == b"NETSCAPE2.0"
            if label == 0xFE:
                dropped.append(f"comment extension ({end - pos} bytes)")
            elif label == 0xFF and not is_loop:
                name = bytes(body[3:14]).decode("latin-1", "replace").strip()
                dropped.append(f"application extension {name!r} ({end - pos} bytes)")
            else:
                out += body
            pos = end
            continue
        if block == 0x2C:                 # image descriptor
            local = data[pos + 9]
            head = 10
            if local & 0x80:
                head += 3 * (2 ** ((local & 0x07) + 1))
            end = _gif_subblocks(data, pos + head + 1)
            out += data[pos:end]
            payload += data[pos + head : end]
            pos = end
            continue
        raise ValueError(f"unexpected GIF block 0x{block:02x} at byte {pos}")

    return bytes(out), dropped, bytes(payload)


# ---------------------------------------------------------------- OOXML / ODT

OOXML_BLANK = [
    "dc:creator", "cp:lastModifiedBy", "cp:revision", "cp:lastPrinted",
    "dcterms:created", "dcterms:modified", "cp:category", "cp:keywords",
    "Company", "Manager", "TotalTime", "Application", "AppVersion",
    "meta:initial-creator", "meta:editing-cycles", "meta:editing-duration",
    "meta:generator", "dc:date",
]
ZIP_DROP = re.compile(r"^docProps/thumbnail\.|^Thumbnails/", re.I)


def _blank_elements(xml: str) -> tuple[str, list[str]]:
    """Empty the text of identifying elements, leaving the rest untouched."""
    hits: list[str] = []
    for tag in OOXML_BLANK:
        pattern = re.compile(rf"<{re.escape(tag)}(\s[^>]*)?>(.*?)</{re.escape(tag)}>", re.S)

        def repl(m: re.Match) -> str:
            if m.group(2).strip():
                hits.append(f"{tag} = {m.group(2).strip()[:60]!r}")
            return f"<{tag}{m.group(1) or ''}></{tag}>"

        xml = pattern.sub(repl, xml)
    return xml, hits


def _anonymise_authors(xml: str) -> tuple[str, list[str]]:
    """Replace author names on tracked changes and comments."""
    names = set(re.findall(r'(?:w:author|meta:creator)="([^"]*)"', xml))
    names.discard("Author")
    xml = re.sub(r'w:author="[^"]*"', 'w:author="Author"', xml)
    xml = re.sub(r'w:initials="[^"]*"', 'w:initials="A"', xml)
    hits = [f"tracked-change/comment author {n!r}" for n in sorted(names) if n]
    return xml, hits


def strip_zip_document(path: Path, dest: Path, opts) -> list[str]:
    """Rewrite an OOXML or ODT package, reporting what was changed."""
    dropped: list[str] = []
    with zipfile.ZipFile(path) as src:
        entries = src.infolist()
        data = {info.filename: src.read(info.filename) for info in entries}

    out_entries = []
    for info in entries:
        name = info.filename
        if ZIP_DROP.match(name):
            dropped.append(f"{name} (embedded preview, {len(data[name])} bytes)")
            continue
        blob = data[name]
        if name in ("docProps/core.xml", "docProps/app.xml", "meta.xml"):
            text = blob.decode("utf-8", "replace")
            text, hits = _blank_elements(text)
            dropped += [f"{name}: {h}" for h in hits]
            blob = text.encode("utf-8")
        elif opts.deep and name.endswith(".xml") and (
            b"w:author" in blob or b"<w:rsids" in blob
        ):
            text = blob.decode("utf-8", "replace")
            text, hits = _anonymise_authors(text)
            before = len(text)
            text = re.sub(r"<w:rsids>.*?</w:rsids>", "", text, flags=re.S)
            text = re.sub(r'\sw:rsid[A-Za-z]*="[^"]*"', "", text)
            if len(text) != before:
                hits.append("Word rsid revision fingerprints")
            dropped += [f"{name}: {h}" for h in hits]
            blob = text.encode("utf-8")
        elif not opts.deep and (b"w:author=" in blob and name.endswith(".xml")):
            names = sorted(set(re.findall(rb'w:author="([^"]+)"', blob)))
            for n in names:
                dropped.append(
                    f"{name}: author {n.decode('utf-8', 'replace')!r} "
                    "NOT removed, needs --deep"
                )
        out_entries.append((info, blob))

    with zipfile.ZipFile(dest, "w") as out:
        for info, blob in out_entries:
            new = zipfile.ZipInfo(info.filename, date_time=(1980, 1, 1, 0, 0, 0))
            new.compress_type = info.compress_type
            new.external_attr = info.external_attr
            out.writestr(new, blob)
    return dropped


# ---------------------------------------------------------------- PDF / TIFF

PDF_KEYS = (b"/Author", b"/Creator", b"/Producer", b"/Title", b"/Subject",
            b"/Keywords", b"/Company", b"/SourceModified")


def inspect_pdf(data: bytes) -> list[str]:
    found = []
    for key in PDF_KEYS:
        m = re.search(re.escape(key) + rb"\s*\((.{0,120}?)\)", data, re.S)
        if m:
            value = m.group(1).decode("latin-1", "replace")
            found.append(f"{key.decode()} = {value!r}")
        elif key in data:
            found.append(f"{key.decode()} present")
    if b"/Type/Metadata" in data or b"/Type /Metadata" in data:
        found.append("XMP metadata stream")
    return found


def strip_pdf(path: Path, dest: Path) -> list[str]:
    """Strip PDF metadata via pikepdf, if it is installed."""
    try:
        import pikepdf
    except ImportError:
        return []
    with pikepdf.open(path) as pdf:
        removed = [f"/Info {k}" for k in list(pdf.docinfo.keys())]
        pdf.docinfo.clear()
        if "/Metadata" in pdf.Root:
            del pdf.Root["/Metadata"]
            removed.append("XMP metadata stream")
        pdf.save(dest, linearize=False)
    return removed


# ---------------------------------------------------------------- driver

IMAGE_HANDLERS = {".jpg": strip_jpeg, ".jpeg": strip_jpeg, ".jpe": strip_jpeg,
                  ".png": strip_png, ".webp": strip_webp, ".gif": strip_gif}
ZIP_DOCS = {".docx", ".xlsx", ".pptx", ".docm", ".xlsm", ".pptm",
            ".odt", ".ods", ".odp", ".epub"}
REPORT_ONLY = {".tif", ".tiff"}


def process(path: Path, opts) -> tuple[bool, list[str], bool]:
    """Return (anything_found, messages, file_was_rewritten) for one file."""
    suffix = path.suffix.lower()

    if suffix in REPORT_ONLY:
        return True, ["TIFF metadata is reported only; IFD rewriting is not "
                      "implemented. Convert to PNG, or install exiftool."], False

    if suffix == ".pdf":
        found = inspect_pdf(path.read_bytes())
        if not found:
            return False, [], False
        if not opts.write:
            return True, found, False
        dest = path.with_suffix(".pdf.tmp")
        removed = strip_pdf(path, dest)
        if not removed:
            dest.unlink(missing_ok=True)
            return True, found + [
                "NOT stripped: needs the pikepdf module "
                "(python -m pip install pikepdf)"
            ], False
        _commit(path, dest, opts)
        return True, removed, True

    if suffix in IMAGE_HANDLERS:
        data = path.read_bytes()
        new, dropped, payload = IMAGE_HANDLERS[suffix](data, opts)
        if not dropped:
            return False, [], False
        if not opts.write:
            return True, dropped, False
        # Confirm the compressed image data survived untouched.
        _, _, check = IMAGE_HANDLERS[suffix](new, opts)
        if check != payload:
            raise ValueError("image payload changed; refusing to write")
        dest = path.with_suffix(path.suffix + ".tmp")
        dest.write_bytes(new)
        _commit(path, dest, opts)
        saved = len(data) - len(new)
        return True, dropped + [
            f"image data verified identical, {saved} bytes saved"
        ], True

    if suffix in ZIP_DOCS:
        dest = path.with_suffix(path.suffix + ".tmp")
        try:
            dropped = strip_zip_document(path, dest, opts)
            if dropped and opts.write:
                _commit(path, dest, opts)
            else:
                dest.unlink(missing_ok=True)
        except Exception:
            dest.unlink(missing_ok=True)
            raise
        return bool(dropped), dropped, bool(dropped) and opts.write

    return False, [], False


def _commit(path: Path, tmp: Path, opts) -> None:
    if not opts.no_backup:
        shutil.copy2(path, path.with_suffix(path.suffix + ".bak"))
    tmp.replace(path)


def iter_files(targets: list[str]) -> list[Path]:
    known = set(IMAGE_HANDLERS) | ZIP_DOCS | REPORT_ONLY | {".pdf"}
    files: list[Path] = []
    for target in targets:
        p = Path(target)
        if p.is_file():
            files.append(p)
        elif p.is_dir():
            files += [
                c for c in sorted(p.rglob("*"))
                if c.is_file() and c.suffix.lower() in known
                and ".git" not in c.parts
            ]
        else:
            print(f"strip_metadata: no such path: {target}", file=sys.stderr)
    return files


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(
        prog="strip_metadata.py",
        description="Report or remove embedded metadata in files you own.",
        epilog="Default is a read-only report; pass --write to change files.",
    )
    parser.add_argument("paths", nargs="+", help="files or directories")
    parser.add_argument("--write", action="store_true",
                        help="rewrite files in place, keeping a .bak copy")
    parser.add_argument("--no-backup", action="store_true",
                        help="do not keep a .bak copy when writing")
    parser.add_argument("--strip-icc", action="store_true",
                        help="also remove ICC colour profiles (changes rendering)")
    parser.add_argument("--deep", action="store_true",
                        help="anonymise Office tracked-change and comment authors "
                             "and remove Word rsid fingerprints")
    parser.add_argument("-q", "--quiet", action="store_true",
                        help="only list files that have metadata")
    opts = parser.parse_args(argv)

    # Metadata values are often non-ASCII, which the Windows console will not
    # print under its default code page.
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8", errors="replace")

    files = iter_files(opts.paths)
    hits = 0
    rewritten = 0
    errors = 0

    for path in files:
        try:
            found, messages, changed = process(path, opts)
        except Exception as exc:
            print(f"\n{path}\n  error: {exc}")
            errors += 1
            continue
        if found:
            hits += 1
            rewritten += changed
            print(f"\n{path}  [{'removed' if changed else 'found'}]")
            for m in messages:
                print(f"  - {m}")
        elif not opts.quiet:
            print(f"{path}: no metadata found")

    remaining = hits - rewritten
    print(
        f"\n{len(files)} file(s) scanned, {hits} with metadata, "
        f"{rewritten} rewritten, {remaining} left as-is, {errors} error(s)."
    )
    if errors:
        return 2
    return 1 if remaining else 0


if __name__ == "__main__":
    sys.exit(main())
