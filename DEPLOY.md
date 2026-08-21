# Saytni internetga joylashtirish (deploy) yo'riqnomasi

Sayt sof HTML/CSS/JS — server, ma'lumotlar bazasi yoki to'lov kerak emas. Quyidagi
usullarning barchasi **bepul** va **HTTPS (qulf belgisi)** bilan keladi.

---

## A variant — GitHub Pages (tavsiya etiladi)

**Nega:** bepul, doimiy, fayllar tarixi saqlanadi va yangilanishni bitta buyruq bilan
yuborish mumkin. Loyihada allaqachon git repozitoriysi bor.

### 1-qadam. GitHub akkaunti

1. https://github.com/signup ga kiring.
2. Email, parol, foydalanuvchi nomi (masalan `vbakhriddinov`) kiriting.
3. Emailingizga kelgan kodni tasdiqlang.

### 2-qadam. Bo'sh repozitoriy yaratish

1. https://github.com/new ga kiring.
2. **Repository name:** `academic-website` (yoki `bakhriddinov.uz`)
3. **Public** ni tanlang (Pages bepul ishlashi uchun shart).
4. **MUHIM:** "Add a README file", ".gitignore", "license" — hech birini
   belgilamang. Repozitoriy butunlay bo'sh bo'lishi kerak.
5. **Create repository** tugmasini bosing.

### 3-qadam. Fayllarni yuborish

Ochilgan sahifada `https://github.com/FOYDALANUVCHI/academic-website.git`
ko'rinishidagi manzil chiqadi. PowerShell'da quyidagilarni ketma-ket bajaring
(`FOYDALANUVCHI` o'rniga o'z nomingizni yozing):

```
cd D:\academic-website
git branch -M main
git remote add origin https://github.com/FOYDALANUVCHI/academic-website.git
git push -u origin main
```

Birinchi `push` da GitHub login oynasi ochiladi — brauzer orqali tasdiqlaysiz.

### 4-qadam. Pages'ni yoqish

1. Repozitoriyda yuqoridagi **Settings** tugmasini bosing.
2. Chap menyudan **Pages** ni tanlang.
3. **Source:** "Deploy from a branch"
4. **Branch:** `main`, papka: `/ (root)` → **Save**
5. 1–2 daqiqadan so'ng sahifa tepasida manzil paydo bo'ladi:
   `https://FOYDALANUVCHI.github.io/academic-website/`

Shu manzil endi butun dunyoda ochiladi.

### 5-qadam. Keyingi yangilanishlar

Faylni tahrirlaganingizdan keyin:

```
cd D:\academic-website
git add -A
git commit -m "Yangi munosabat qo'shildi"
git push
```

1 daqiqada sayt yangilanadi. (Bu buyruqlarni men ham bajarib bera olaman.)

---

## B variant — Netlify Drop (eng tez start)

Agar GitHub bilan ovora bo'lishni istamasangiz:

1. https://app.netlify.com/drop ga kiring.
2. `D:\academic-website` papkasini sichqoncha bilan sudrab, sahifadagi
   maydonga tashlang.
3. 30 soniyada `https://tasodifiy-nom.netlify.app` manzili beriladi.

**Kamchiligi:** har safar yangilaganda papkani qayta tashlashingiz kerak va
manzil tasodifiy bo'ladi (akkaunt ochsangiz, nomini o'zgartirish mumkin).

---

## bakhriddinov.uz domenini ulash

### GitHub Pages uchun

**1.** Loyiha papkasida `CNAME` nomli fayl yarating, ichiga faqat shu satrni yozing:

```
bakhriddinov.uz
```

So'ng `git add -A; git commit -m "Add CNAME"; git push` qiling.

**2.** Domeningiz sotib olingan joyda (masalan ahost.uz, uz.uz, GoDaddy) DNS
sozlamalariga kiring va quyidagi yozuvlarni qo'shing:

| Turi | Nomi | Qiymati |
|------|------|---------|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | FOYDALANUVCHI.github.io |

**3.** GitHub → Settings → Pages → **Custom domain** maydoniga `bakhriddinov.uz`
yozing va **Save**. So'ng **Enforce HTTPS** ni belgilang (bir necha soatdan keyin
faollashadi).

DNS o'zgarishi 15 daqiqadan 24 soatgacha tarqaladi.

### Netlify uchun

Site settings → Domain management → Add custom domain → `bahriddinov.uz` →
Netlify sizga kerakli DNS yozuvlarini o'zi ko'rsatadi.

---

## Tez-tez uchraydigan muammolar

**Sayt ochildi, lekin dizayn yo'q (oq sahifa, oddiy matn).**
`assets` papkasi yuklanmagan. `git status` bilan tekshiring — barcha fayllar
commit qilinganiga ishonch hosil qiling.

**Rasm ko'rinmayapti.**
Fayl nomi katta-kichik harfga sezgir: `profile.jpg` va `Profile.JPG` — boshqa-boshqa
fayl hisoblanadi. Linux serverda bu muhim.

**O'zgarish ko'rinmayapti.**
Brauzer eski nusxani saqlab qolgan — **Ctrl+F5** bosing.

**`git push` xato beryapti: "rejected".**
Repozitoriy bo'sh emas edi (2-qadamda README qo'shilgan). Quyidagini bajaring:
`git pull --rebase origin main` so'ng yana `git push`.
