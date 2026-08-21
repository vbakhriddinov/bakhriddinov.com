# bakhriddinov.uz — shaxsiy akademik veb-sayt

Viqorjon Bahriddinov (Vikorjon A. Bakhriddinov) uchun sof HTML/CSS/JavaScript asosidagi **minimalist**, ikki tilli (UZ/EN) sayt. Build jarayoni yo'q — fayllarni istalgan statik hostingga yuklash kifoya.

## Ishga tushirish

```bash
npx http-server -p 3000 -c-1
```

Brauzerda: http://localhost:3000

## Tuzilishi

```
index.html            Bosh sahifa (hero + bio + ma'lumotlar)
teaching.html         Dars berish (o'qitiladigan fanlar)
publications.html     Ilmiy nashrlar (dinamik + ORCID avto-yangilash)
projects.html         Ilmiy loyihalar va grantlar (dinamik)
posts.html            Munosabat / sharhlar (dinamik)
events.html           Tadbirlar va xalqaro hamkorlik (dinamik)
office-hours.html     Qabul vaqtlari + uchrashuv so'rovi shakli
assets/
  css/style.css       Barcha stillar (krem/navy/oltin mavzu)
  js/script.js        Tarjimalar, menyu, nashrlar, loyihalar, tadbirlar, shakl
  js/publications-data.js   Nashrlar ro'yxati (QO'LDA TAHRIRLANADI)
  js/projects-data.js       Ilmiy loyihalar ro'yxati (QO'LDA TAHRIRLANADI)
  js/posts-data.js          Munosabat matnlari (QO'LDA TAHRIRLANADI)
  js/events-data.js         Tadbirlar ro'yxati (QO'LDA TAHRIRLANADI)
  images/profile.jpg  Profil rasmi (kvadrat, ~600x600 tavsiya etiladi)
```

## Yangi maqola qo'shish

`assets/js/publications-data.js` faylini oching, ro'yxat **boshiga** qo'shing:

```js
{
  title: "Maqola sarlavhasi",
  authors: "Bakhriddinov, V.",
  venue: "Jurnal nomi, jild(son), sahifalar",
  year: 2026,
  type: "journal",     // "journal" | "chapter" | "other"
  links: [
    { label: "DOI", url: "https://doi.org/..." }
  ],
},
```

**MUHIM:** havola har doim `{ label: "...", url: "https://..." }` ko'rinishida bo'lishi shart. Yalang'och URL yozilsa, butun ro'yxat ochilmay qoladi.

## Yangi loyiha yoki tadbir qo'shish

Ikkalasi ham bir xil tuzilishda, alohida fayllarda:

- **Ilmiy loyihalar va grantlar** → `assets/js/projects-data.js`
- **Konferensiya, seminar, xalqaro hamkorlik** → `assets/js/events-data.js`

Har bir fayl boshida to'liq namuna berilgan. Maydonlar ikki tilda: `{ uz: "...", en: "..." }`.

## ORCID avto-yangilash

Nashrlar sahifasi ochilganda ORCID ochiq API'sidan (`pub.orcid.org`) yangi ishlar tortiladi va qo'lda ro'yxatda yo'q bo'lganlari **ORCID** belgisi bilan qo'shiladi. ORCID ID `script.js` dagi `ORCID_ID` o'zgaruvchisida.

## Matnlarni tahrirlash

Barcha matnlar `assets/js/script.js` dagi `translations` lug'atida (ikki tilda). HTML'dagi emas, shu lug'atdagi qiymatni o'zgartiring.

Ism-sharif `brand`, `hero.name` kalitlarida:
- UZ: **Viqorjon Bahriddinov**
- EN: **Vikorjon A. Bakhriddinov**

## Dizayn

- Krem fon (#f7f5f0), to'q ko'k (#0f1d32), oltin (#b8923f) aksent
- Sarlavhalar: Cormorant Garamond; matn: Inter
- Ranglar `style.css` boshidagi `:root` blokida

## Hostingga joylash

Barcha fayllarni (assets papkasi bilan) statik hostingga yuklang: GitHub Pages, Netlify, Vercel yoki cPanel/FTP.
