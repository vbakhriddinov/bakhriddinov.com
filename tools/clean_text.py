#!/usr/bin/env python3
"""Find and remove invisible or confusable Unicode in text files.

Character classes are handled differently, because they carry different risk:

  deleted    Invisible characters that render as nothing but survive copy and
             paste: zero-width spaces, soft hyphens, word joiners, variation
             selectors, Unicode tag characters. They break grep, diffs, BibTeX
             keys and LaTeX compilation, and they let text hide from review.
  deleted    Bidirectional controls (U+202A-202E, U+2066-2069), which can make
             source code read differently than it executes.
  folded     Exotic spaces (NBSP, thin space, ideographic space) become U+0020.
  reported   Mixed-script words -- a Cyrillic "a" inside a Latin word -- are
             listed but never changed, because deciding which script was meant
             needs a human.

Typographic folding (curly quotes, dashes, ellipsis) is opt-in via
--ascii-punct and never applies inside Markdown or LaTeX code spans.

Uzbek orthography: U+02BB and U+02BC, the turned comma and apostrophe in
"o'zbek" and "g'alaba", are letters rather than punctuation. They are listed
in PRESERVE and no mode touches them.
"""

from __future__ import annotations

import argparse
import json
import re
import shutil
import sys
import unicodedata
from collections import Counter
from pathlib import Path

# Render as nothing, survive copy-paste. Always removed.
INVISIBLE = {
    0x00AD: "SOFT HYPHEN",
    0x115F: "HANGUL CHOSEONG FILLER",
    0x1160: "HANGUL JUNGSEONG FILLER",
    0x180E: "MONGOLIAN VOWEL SEPARATOR",
    0x200B: "ZERO WIDTH SPACE",
    0x2060: "WORD JOINER",
    0x2061: "FUNCTION APPLICATION",
    0x2062: "INVISIBLE TIMES",
    0x2063: "INVISIBLE SEPARATOR",
    0x2064: "INVISIBLE PLUS",
    0x3164: "HANGUL FILLER",
    0xFEFF: "ZERO WIDTH NO-BREAK SPACE",
    0xFFA0: "HALFWIDTH HANGUL FILLER",
}

# Meaningful in Arabic, Persian and Indic scripts, and in emoji sequences, so
# removal is suppressed when a joiner sits between two pictographs.
JOINERS = {
    0x200C: "ZERO WIDTH NON-JOINER",
    0x200D: "ZERO WIDTH JOINER",
}

# Reordering controls. In source files these are the Trojan Source problem.
BIDI = {
    0x200E: "LEFT-TO-RIGHT MARK",
    0x200F: "RIGHT-TO-LEFT MARK",
    0x202A: "LEFT-TO-RIGHT EMBEDDING",
    0x202B: "RIGHT-TO-LEFT EMBEDDING",
    0x202C: "POP DIRECTIONAL FORMATTING",
    0x202D: "LEFT-TO-RIGHT OVERRIDE",
    0x202E: "RIGHT-TO-LEFT OVERRIDE",
    0x2066: "LEFT-TO-RIGHT ISOLATE",
    0x2067: "RIGHT-TO-LEFT ISOLATE",
    0x2068: "FIRST STRONG ISOLATE",
    0x2069: "POP DIRECTIONAL ISOLATE",
}

# Folded to a plain space.
SPACES = {
    0x00A0: "NO-BREAK SPACE",
    0x1680: "OGHAM SPACE MARK",
    0x2000: "EN QUAD",
    0x2001: "EM QUAD",
    0x2002: "EN SPACE",
    0x2003: "EM SPACE",
    0x2004: "THREE-PER-EM SPACE",
    0x2005: "FOUR-PER-EM SPACE",
    0x2006: "SIX-PER-EM SPACE",
    0x2007: "FIGURE SPACE",
    0x2008: "PUNCTUATION SPACE",
    0x2009: "THIN SPACE",
    0x200A: "HAIR SPACE",
    0x202F: "NARROW NO-BREAK SPACE",
    0x205F: "MEDIUM MATHEMATICAL SPACE",
    0x3000: "IDEOGRAPHIC SPACE",
}

# Applied only under --ascii-punct, and never inside a code span.
PUNCT = {
    0x00AB: '"',
    0x00BB: '"',
    0x2010: "-",
    0x2011: "-",
    0x2012: "-",
    0x2013: "-",
    0x2014: "--",
    0x2015: "--",
    0x2018: "'",
    0x2019: "'",
    0x201A: "'",
    0x201B: "'",
    0x201C: '"',
    0x201D: '"',
    0x201E: '"',
    0x201F: '"',
    0x2026: "...",
    0x2032: "'",
    0x2033: '"',
    0x2212: "-",
}

# Letters in Uzbek Latin orthography and in transliteration. Never altered,
# even though they look like punctuation.
PRESERVE = {0x0294, 0x02B9, 0x02BA, 0x02BB, 0x02BC, 0x02BE, 0x02BF}

DEFAULT_SUFFIXES = (
    ".txt .md .markdown .rst .tex .cls .sty .bib .bbl .html .htm .xhtml .css "
    ".js .mjs .cjs .ts .json .jsonc .csv .tsv .yml .yaml .toml .ini .cfg "
    ".py .r .do .ado .sql .sh .bat .ps1 .srt .vtt .xml .svg"
).split()

SKIP_DIRS = {
    ".git", ".hg", ".svn", "node_modules", "__pycache__", ".venv", "venv",
    ".mypy_cache", ".pytest_cache", ".ruff_cache", "dist", "build", ".next",
}

MAX_BYTES = 20 * 1024 * 1024


def char_name(code: int) -> str:
    """Unicode name, with a fallback for unnamed code points."""
    try:
        return unicodedata.name(chr(code))
    except ValueError:
        pass
    for table in (INVISIBLE, JOINERS, BIDI, SPACES):
        if code in table:
            return table[code]
    if is_variation_selector(code):
        return "VARIATION SELECTOR"
    if is_tag_char(code):
        return "LANGUAGE TAG CHARACTER"
    return "<unnamed>"


def is_variation_selector(code: int) -> bool:
    return 0xFE00 <= code <= 0xFE0F or 0xE0100 <= code <= 0xE01EF


def is_tag_char(code: int) -> bool:
    return 0xE0000 <= code <= 0xE007F


def is_pictographic(ch: str | None) -> bool:
    """Rough test for emoji, used to keep joiners inside emoji sequences."""
    if ch is None:
        return False
    code = ord(ch)
    return (
        0x1F000 <= code <= 0x1FAFF
        or 0x2600 <= code <= 0x27BF
        or 0x2B00 <= code <= 0x2BFF
        or 0x1F1E6 <= code <= 0x1F1FF
        or code == 0xFE0F
    )


def script_of(ch: str) -> str | None:
    """Coarse script label for the mixed-script check."""
    if not ch.isalpha():
        return None
    code = ord(ch)
    if 0x0400 <= code <= 0x052F or 0x2DE0 <= code <= 0x2DFF:
        return "Cyrillic"
    if 0x0370 <= code <= 0x03FF or 0x1F00 <= code <= 0x1FFF:
        return "Greek"
    if code < 0x0250 or 0x1E00 <= code <= 0x1EFF:
        return "Latin"
    return None


def protected_mask(text: str, suffix: str) -> list[bool]:
    """Offsets that --ascii-punct must leave alone (code spans, verbatim)."""
    mask = [False] * len(text)

    def mark(start: int, end: int) -> None:
        for i in range(max(0, start), min(len(text), end)):
            mask[i] = True

    if suffix in (".md", ".markdown", ".rst"):
        offset = 0
        fence = None
        for line in text.splitlines(keepends=True):
            stripped = line.lstrip()
            token = stripped[:3]
            if fence is None and token in ("```", "~~~"):
                fence = token
                mark(offset, offset + len(line))
            elif fence is not None:
                mark(offset, offset + len(line))
                if stripped.startswith(fence):
                    fence = None
            offset += len(line)
        for m in re.finditer(r"`+[^`\n]*`+", text):
            mark(m.start(), m.end())
        for m in re.finditer(r"^(?: {4}|\t)\S.*$", text, re.M):
            mark(m.start(), m.end())
    elif suffix in (".tex", ".cls", ".sty", ".bib", ".bbl"):
        envs = "verbatim|lstlisting|minted|Verbatim|alltt|semiverbatim"
        for m in re.finditer(
            r"\\begin\{(%s)\*?\}.*?\\end\{\1\*?\}" % envs, text, re.S
        ):
            mark(m.start(), m.end())
        for m in re.finditer(r"\\(?:verb|lstinline)\*?(.)(?:(?!\1).)*\1", text):
            mark(m.start(), m.end())
    return mask


def mixed_script_findings(text: str) -> list[dict]:
    """Words mixing Latin with Cyrillic or Greek letters. Report only."""
    found: list[dict] = []
    line = 1
    col = 1
    word: list[str] = []
    word_pos = (1, 1)

    def flush() -> None:
        if len(word) < 2:
            return
        counts = Counter(s for s in (script_of(c) for c in word) if s)
        if len(counts) < 2:
            return
        dominant = counts.most_common(1)[0][0]
        odd = {
            f"U+{ord(c):04X}"
            for c in word
            if script_of(c) is not None and script_of(c) != dominant
        }
        scripts = "+".join(sorted(counts))
        found.append(
            {
                "line": word_pos[0],
                "col": word_pos[1],
                "codepoint": ", ".join(sorted(odd)),
                "name": f"mixed script in {''.join(word)!r} ({scripts})",
                "category": "mixed-script",
                "action": "reported only",
            }
        )

    for ch in text:
        if ch.isalpha() or ch in "-_'":
            if not word:
                word_pos = (line, col)
            word.append(ch)
        else:
            flush()
            word = []
        if ch == "\n":
            line += 1
            col = 1
        else:
            col += 1
    flush()
    return found


def analyze(text: str, suffix: str, opts: argparse.Namespace):
    """Return (cleaned_text, findings). Findings are reported in file order."""
    out: list[str] = []
    findings: list[dict] = []
    mask = protected_mask(text, suffix) if opts.ascii_punct else None
    line = 1
    col = 1

    def note(code: int, category: str, action: str) -> None:
        findings.append(
            {
                "line": line,
                "col": col,
                "codepoint": f"U+{code:04X}",
                "name": char_name(code),
                "category": category,
                "action": action,
            }
        )

    for i, ch in enumerate(text):
        code = ord(ch)
        keep = True

        if code in PRESERVE or ch in "\n\r\t":
            pass
        elif code == 0xFEFF and i == 0:
            # A leading byte-order mark is often deliberate on Windows.
            if opts.strip_bom:
                note(code, "invisible", "removed")
                keep = False
            else:
                note(code, "invisible", "kept (leading BOM, use --strip-bom)")
        elif code in INVISIBLE:
            note(code, "invisible", "removed")
            keep = False
        elif code in JOINERS:
            in_emoji = is_pictographic(text[i - 1] if i else None) and is_pictographic(
                text[i + 1] if i + 1 < len(text) else None
            )
            if opts.keep_joiners or in_emoji:
                note(code, "joiner", "kept (emoji or script joiner)")
            else:
                note(code, "joiner", "removed")
                keep = False
        elif code in BIDI:
            note(code, "bidi", "removed")
            keep = False
        elif is_variation_selector(code) or is_tag_char(code):
            note(code, "invisible", "removed")
            keep = False
        elif code in SPACES:
            if opts.keep_nbsp and code in (0x00A0, 0x202F):
                note(code, "space", "kept (--keep-nbsp)")
            else:
                note(code, "space", "folded to U+0020")
                out.append(" ")
                keep = False
        elif opts.ascii_punct and code in PUNCT:
            if mask is not None and mask[i]:
                note(code, "punctuation", "kept (code span)")
            else:
                replacement = PUNCT[code]
                note(code, "punctuation", f"folded to {replacement!r}")
                out.append(replacement)
                keep = False

        if keep:
            out.append(ch)

        if ch == "\n":
            line += 1
            col = 1
        else:
            col += 1

    findings.extend(mixed_script_findings(text))
    findings.sort(key=lambda f: (f["line"], f["col"]))
    return "".join(out), findings


def read_text(path: Path) -> str | None:
    """Decode as UTF-8, keeping line endings literal. None if not text."""
    raw = path.read_bytes()
    if b"\x00" in raw[:8192]:
        return None
    try:
        return raw.decode("utf-8")
    except UnicodeDecodeError:
        return None


def iter_files(targets: list[str], suffixes: set[str]) -> list[Path]:
    files: list[Path] = []
    for target in targets:
        p = Path(target)
        if p.is_file():
            files.append(p)
        elif p.is_dir():
            for child in sorted(p.rglob("*")):
                if not child.is_file():
                    continue
                if any(part in SKIP_DIRS for part in child.parts):
                    continue
                if suffixes and child.suffix.lower() not in suffixes:
                    continue
                files.append(child)
        else:
            print(f"clean_text: no such path: {target}", file=sys.stderr)
    return files


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(
        prog="clean_text.py",
        description="Report or remove invisible and confusable Unicode.",
        epilog=(
            "Default is a read-only report; pass --write to change files. "
            "--ascii-punct folds curly quotes and dashes to ASCII and is off "
            "by default, because those characters are usually intentional."
        ),
    )
    parser.add_argument("paths", nargs="+", help="files or directories")
    parser.add_argument("--write", action="store_true", help="modify files in place")
    parser.add_argument(
        "-o", "--output", help="write a single cleaned file here instead"
    )
    parser.add_argument(
        "--ascii-punct",
        action="store_true",
        help="also fold curly quotes, dashes and ellipsis to ASCII",
    )
    parser.add_argument(
        "--keep-nbsp", action="store_true", help="leave non-breaking spaces alone"
    )
    parser.add_argument(
        "--keep-joiners",
        action="store_true",
        help="leave zero-width joiners and non-joiners alone",
    )
    parser.add_argument(
        "--strip-bom",
        action="store_true",
        help="also remove a byte-order mark at the start of a file",
    )
    parser.add_argument(
        "--no-backup",
        action="store_true",
        help="do not keep a .bak copy when writing",
    )
    parser.add_argument(
        "--ext",
        action="append",
        default=[],
        metavar=".EXT",
        help="extension to scan when given a directory (repeatable)",
    )
    parser.add_argument(
        "--all-ext",
        action="store_true",
        help="scan every file in a directory, not just known text extensions",
    )
    parser.add_argument("--json", action="store_true", help="machine-readable output")
    parser.add_argument(
        "-q", "--quiet", action="store_true", help="only list files with findings"
    )
    return parser


def main(argv: list[str] | None = None) -> int:
    # The findings name non-ASCII characters, which the Windows console will
    # not print under its default code page.
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    opts = build_parser().parse_args(argv)

    if opts.ext:
        suffixes = {e if e.startswith(".") else "." + e for e in opts.ext}
    elif opts.all_ext:
        suffixes = set()
    else:
        suffixes = set(DEFAULT_SUFFIXES)

    files = iter_files(opts.paths, suffixes)
    if opts.output and len(files) != 1:
        print("clean_text: -o needs exactly one input file", file=sys.stderr)
        return 2

    report: list[dict] = []
    total_changes = 0
    changed_files = 0

    for path in files:
        if path.stat().st_size > MAX_BYTES:
            if not opts.quiet:
                print(f"{path}: skipped, larger than 20 MB")
            continue
        text = read_text(path)
        if text is None:
            continue

        cleaned, findings = analyze(text, path.suffix.lower(), opts)
        actionable = [
            f for f in findings if f["action"].startswith(("removed", "folded"))
        ]
        total_changes += len(actionable)

        if findings:
            report.append({"path": str(path), "findings": findings})
            if not opts.json:
                print(f"\n{path}")
                for f in findings:
                    print(
                        f"  {f['line']}:{f['col']:<4} {f['codepoint']:<22} "
                        f"{f['name'][:46]:<46} {f['action']}"
                    )
        elif not (opts.json or opts.quiet):
            print(f"{path}: clean")

        if cleaned != text:
            changed_files += 1
            if opts.output:
                Path(opts.output).write_text(cleaned, encoding="utf-8", newline="")
                if not opts.json:
                    print(f"  -> wrote {opts.output}")
            elif opts.write:
                if not opts.no_backup:
                    shutil.copy2(path, path.with_suffix(path.suffix + ".bak"))
                path.write_text(cleaned, encoding="utf-8", newline="")
                if not opts.json:
                    note = "" if opts.no_backup else f" (backup: {path.name}.bak)"
                    print(f"  -> rewrote {path}{note}")
        elif opts.output:
            Path(opts.output).write_text(cleaned, encoding="utf-8", newline="")

    if opts.json:
        print(json.dumps({"files": report, "changes": total_changes}, indent=2))
    elif not total_changes:
        print(f"\n{len(files)} file(s) scanned, nothing to change.")
    else:
        verb = "rewrote" if (opts.write or opts.output) else "would change"
        print(
            f"\n{len(files)} file(s) scanned, {total_changes} character(s) to "
            f"change in {changed_files} file(s); {verb} {changed_files}."
        )

    if total_changes and not (opts.write or opts.output):
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
