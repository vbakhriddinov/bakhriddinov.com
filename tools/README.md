# tools — matn va metadata tozalash

O'z fayllaringiz uchun ikkita mustaqil skript. Ikkisi ham **faqat Python
standart kutubxonasidan** foydalanadi (Python 3.10+), hech qanday paket
o'rnatish shart emas.

| Skript | Vazifasi |
|--------|----------|
| `clean_text.py` | Matn fayllaridagi ko'rinmas va chalkashtiruvchi Unicode belgilarni topadi va olib tashlaydi |
| `strip_metadata.py` | Rasm va hujjatlardagi ichki metadata (EXIF, XMP, muallif nomi) ni ko'rsatadi va o'chiradi |

**Ikkisi ham sukut bo'yicha hech narsani o'zgartirmaydi** — faqat hisobot
beradi. O'zgartirish uchun `--write` kerak, va u holda yonida `.bak` zaxira
nusxasi qoladi (`--no-backup` bilan o'chiriladi).

---

## clean_text.py

Qo'lyozmalarda, LaTeX va BibTeX fayllarida ko'rinmas belgilar katta muammo
tug'diradi: `grep` ishlamaydi, `diff` chalkashadi, BibTeX kalitlari buziladi,
LaTeX kompilyatsiya qilmaydi. Bu skript ularni topadi.

### Tekshirish (hech narsa o'zgarmaydi)

```bash
python tools/clean_text.py maqola.tex
```

Butun papkani tekshirish:

```bash
python tools/clean_text.py .
```

Chiqish kodi: `0` — toza, `1` — o'zgartirish kerak. Shuning uchun uni
pre-commit yoki CI da ishlatish mumkin (`--json` mashina uchun chiqish beradi).

### Tozalash

```bash
python tools/clean_text.py maqola.tex --write
```

Yoki natijani boshqa faylga yozish:

```bash
python tools/clean_text.py maqola.tex -o maqola-toza.tex
```

### Nima o'zgaradi

| Sinf | Amal | Misollar |
|------|------|----------|
| Ko'rinmas belgilar | **o'chiriladi** | U+200B zero-width space, U+00AD soft hyphen, U+2060 word joiner, variation selector, Unicode tag belgilari |
| Bidi boshqaruvchilari | **o'chiriladi** | U+202A–202E, U+2066–2069 (kod faylida xavfli) |
| G'alati bo'shliqlar | **oddiy bo'shliqqa** | U+00A0 NBSP, U+2009 thin space, U+3000 ideographic space |
| Aralash yozuvli so'zlar | **faqat ogohlantiradi** | lotin so'zi ichidagi kirill `а` — qaysi harf kerakligini odam hal qiladi |

### Nima o'zgarmaydi

- **O'zbek harflari `ʻ` (U+02BB) va `ʼ` (U+02BC)** — bular tinish belgisi emas,
  harf (`oʻzbek`, `gʻalaba`). Skriptning `PRESERVE` ro'yxatida, hech qaysi
  rejim ularga tegmaydi.
- Kirill va yunon harflari, `—`, `–`, `→`, `·`, `©`, `№` — hammasi joyida
  qoladi.
- Emoji ichidagi zero-width joiner (masalan `👩‍💻`) saqlanadi.
- Fayl boshidagi BOM saqlanadi (`--strip-bom` bilan o'chiriladi).
- Satr oxiri (CRLF/LF) o'zgarmaydi.

### Tipografiyani ASCII ga aylantirish (ixtiyoriy)

Word'dan LaTeX'ga ko'chirganda qiyshiq qo'shtirnoqlar muammo beradi.
`--ascii-punct` ularni to'g'rilaydi:

```bash
python tools/clean_text.py maqola.tex --ascii-punct --write
```

`“ ” ‘ ’` → `" '`, `–` → `-`, `—` → `--`, `…` → `...`

Bu **sukut bo'yicha o'chirilgan**, chunki bu belgilar ko'pincha ataylab
qo'yilgan. Markdown va LaTeX kod bloklari (`` ` ``, ```` ``` ````,
`\begin{verbatim}`, `\verb`) ichida bu rejim ishlamaydi.

### Foydali kalitlar

| Kalit | Ma'nosi |
|-------|---------|
| `--keep-nbsp` | NBSP ni tegmasdan qoldirish |
| `--keep-joiners` | zero-width joiner'larni qoldirish (arab, fors, hind yozuvlari uchun) |
| `--ext .tex` | papkada faqat shu kengaytmani tekshirish (bir necha marta berish mumkin) |
| `--json` | mashina o'qiy oladigan hisobot |
| `-q` | faqat muammosi bor fayllarni ko'rsatish |

---

## strip_metadata.py

Rasm va hujjatlar ichida ism, qurilma modeli, GPS koordinatasi, ish vaqti va
tahrir tarixi saqlanadi. Saytga rasm yuklashdan yoki maqolani jurnalga
yuborishdan oldin shuni tekshirish foydali.

### Ko'rish

```bash
python tools/strip_metadata.py assets/images/
```

### O'chirish

```bash
python tools/strip_metadata.py assets/images/ --write
```

### Qo'llab-quvvatlanadigan formatlar

| Format | Nima o'chadi | Nima qoladi |
|--------|--------------|-------------|
| JPEG | EXIF, XMP, IPTC/Photoshop, izohlar | JFIF zichligi, ICC rang profili, Adobe rang markeri |
| PNG | `tEXt`, `zTXt`, `iTXt` (XMP), `eXIf`, `tIME` | rang va animatsiya bloklari, `iCCP` |
| WebP | `EXIF`, `XMP ` bloklari (+ VP8X bayroqlari tuzatiladi) | `ICCP`, rasm ma'lumoti |
| GIF | izoh va application extension'lar | `NETSCAPE2.0` (takrorlanish) |
| DOCX / XLSX / PPTX | muallif, oxirgi tahrirchi, tashkilot, tahrir soni, ish vaqti, ichki eskiz | hujjat matni va sarlavhasi |
| ODT / EPUB | `meta.xml` dagi muallif va tahrir statistikasi | matn |
| PDF | `/Info` va XMP — faqat `pikepdf` o'rnatilgan bo'lsa | matn |
| TIFF | **faqat ko'rsatadi**, o'chirmaydi | — |

**Rasm sifati buzilmaydi.** Skript rasmni qayta kodlamaydi — siqilgan rasm
ma'lumoti (JPEG entropy, PNG `IDAT`, WebP `VP8`/`VP8L`, GIF LZW) bayt-baytga
ko'chiriladi, faqat metadata konteynerlari olib tashlanadi. Yozishdan oldin
skript rasm ma'lumoti o'zgarmaganini o'zi tekshiradi va mos kelmasa yozishdan
bosh tortadi.

### Ko'r-ko'rona taqriz (double-blind) uchun

Word hujjatida tracked changes va izohlar muallif ismini saqlaydi. Sukut
bo'yicha skript ularni **ko'rsatadi, lekin o'chirmaydi**. O'chirish uchun:

```bash
python tools/strip_metadata.py maqola.docx --write --deep
```

`--deep` tracked change va izoh muallifini `Author` ga o'zgartiradi hamda
Word'ning `rsid` tahrir izlarini olib tashlaydi.

> **Diqqat:** bu metadata'ni tozalaydi, lekin tracked change'larning o'zini
> qabul qilmaydi. Jurnalga yuborishdan oldin Word'da *Accept All Changes*
> qilib, keyin shu skriptni ishlatish to'g'ri bo'ladi.

### PDF uchun

PDF metadata'si har doim ko'rsatiladi, lekin o'chirish uchun bitta ixtiyoriy
paket kerak:

```bash
python -m pip install pikepdf
```

Undan keyin `--write` PDF'da ham ishlaydi.

### Rang profili haqida

ICC rang profili sukut bo'yicha **saqlanadi**, chunki uni olib tashlash
rasmning rangini o'zgartiradi. Agar kerak bo'lsa: `--strip-icc`.

---

## Eslatma: bu papka saytda ko'rinadi

Sayt GitHub Pages'da repozitoriy ildizidan (`/ (root)`) tarqatiladi, ya'ni bu
skriptlar `https://.../tools/clean_text.py` manzilida ochiq bo'ladi. Ularda
hech qanday maxfiy ma'lumot yo'q, shuning uchun bu xavfsiz. Yashirish
kerak bo'lsa, ildizda `_config.yml` yaratib quyidagini yozish kifoya:

```yaml
exclude: [tools]
```
