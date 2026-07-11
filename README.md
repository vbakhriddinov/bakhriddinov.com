# bakhriddinov.uz — shaxsiy akademik veb-sayt

Vikorjon A. Bakhriddinov (Bahriddinov Viqorjon) uchun sof HTML/CSS/JavaScript asosidagi ikki tilli (UZ/EN) shaxsiy akademik sayt. Hech qanday build jarayoni yo'q — fayllarni istalgan statik hostingga yuklash kifoya.

## Ishga tushirish

```bash
npx http-server -p 3000 -c-1
```

So'ng brauzerda: http://localhost:3000

(Yoki VS Code "Live Server" kengaytmasi, yoki `python -m http.server 3000`.)

## Tuzilishi

```
index.html            Bosh sahifa
about.html            Men haqimda
research.html         Tadqiqotlar
education.html        Ta'lim
projects.html         Loyihalar va grantlar
publications.html     Ilmiy nashrlar (dinamik ro'yxat)
contact.html          Bog'lanish
assets/
  css/style.css       Barcha stillar (yorug'/qorong'i mavzu o'zgaruvchilari)
  js/script.js        Til almashtirish, mavzu, menyu, ORCID avto-yangilash
  js/publications-data.js   Nashrlar ro'yxati (QO'LDA TAHRIRLANADI)
  images/profile.jpg  Profil rasmi
```

## Yangi maqola qo'shish (qo'lda)

`assets/js/publications-data.js` faylini oching va ro'yxat boshiga yangi obyekt qo'shing:

```js
{
  title: "Maqola sarlavhasi",
  authors: "Bakhriddinov, V.",
  venue: "Jurnal nomi, jild(son), sahifalar",
  year: 2026,
  type: "journal",            // "journal" | "chapter" | "other"
  links: [
    { label: "PDF", url: "https://..." },
    { label: "DOI", url: "https://doi.org/..." }
  ]
},
```

Havola yorlig'ini ikki tilda berish ham mumkin: `label: { uz: "Maqola", en: "Article" }`.

## ORCID avto-yangilash

`publications.html` ochilganda sayt ORCID ochiq API'sidan (`pub.orcid.org`) profil ishlarini tortadi va qo'lda kiritilgan ro'yxatda yo'q yangi nashrlarni **ORCID** belgisi bilan avtomatik qo'shadi. Sarlavhasi mos keladigan ishlar takrorlanmaydi (qo'lda kiritilgan yozuv ustuvor). Internet bo'lmasa, qo'lda kiritilgan ro'yxat ko'rsatilaveradi.

ORCID ID `assets/js/script.js` faylida `ORCID_ID` o'zgaruvchisida saqlanadi.

## Til va mavzu

- **UZ/EN** tugmalari navbar'da; barcha matnlar `script.js` dagi `translations` lug'atida. Yangi matn qo'shsangiz, HTML'da `data-i18n="kalit"` atributini qo'ying va lug'atga `{ uz, en }` juftligini yozing.
- **Tun/kun** tugmasi navbar'da; yorug' rejim standart, tanlov `localStorage`da saqlanadi. Ranglar `style.css` boshidagi `:root` (yorug') va `[data-theme="dark"]` (qorong'i) bloklarida.

## Kontaktlar va boshqa ma'lumotlar

- Aloqa ma'lumotlari va ijtimoiy profillar: `contact.html`
- Bio, loyihalar, ta'lim: tegishli HTML fayllarda va `script.js` tarjimalar lug'atida
- Profil rasmi: `assets/images/profile.jpg` ni almashtiring (600×600 tavsiya etiladi)

## Hostingga joylash

Barcha fayllarni (assets papkasi bilan birga) istalgan statik hostingga yuklang: GitHub Pages, Netlify, Vercel, yoki oddiy cPanel/FTP hosting. `bakhriddinov.uz` domenini hostingga bog'lash provayder sozlamalarida amalga oshiriladi.
