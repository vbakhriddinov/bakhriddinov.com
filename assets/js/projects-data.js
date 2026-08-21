// ==========================================================================
// ILMIY LOYIHALAR VA GRANTLAR (qo'lda tahrirlanadi)
//
// Yangi loyiha qo'shish uchun ro'yxat BOSHIGA yangi blok qo'shing:
//
//   {
//     org:   { uz: "Tashkilot", en: "Organization" },
//     title: { uz: "Loyiha nomi", en: "Project title" },
//     date:  { uz: "Loyiha raqami · Roli", en: "Project number · Role" },
//     desc:  { uz: "Qisqacha tavsif...", en: "Short description..." },
//     link:  { label: { uz: "Batafsil", en: "Details" }, url: "https://..." }
//   },
//
// `link` ixtiyoriy — kerak bo'lmasa, o'sha qatorni butunlay o'chirib tashlang.
// Har bir blokdan keyin vergul (,) turishi shart.
// ==========================================================================

var siteProjects = [
  {
    org: {
      uz: "Toshkent davlat iqtisodiyot universiteti",
      en: "Tashkent State University of Economics",
    },
    title: {
      uz: "Mamlakatlarga xos xatarlarni tasniflash tizimining milliy modeli",
      en: "National Model for the Country Risk Classification System",
    },
    date: {
      uz: "AL-8023082021-sonli amaliy loyiha · Loyiha menejeri",
      en: "Applied project No. AL-8023082021 · Project manager",
    },
    desc: {
      uz: "Iqtisodiy hamkorlik va taraqqiyot tashkiloti (OECD) indikatorlari asosida O'zbekistonning mamlakat xatarlari tasnifidagi o'rnini baholovchi milliy modelni ishlab chiqish bo'yicha loyihada loyiha menejeri bo'ldim.",
      en: "I served as project manager on the project developing a national model that assesses Uzbekistan's position in the country risk classification system based on OECD indicators.",
    },
  },
  {
    org: {
      uz: "Toshkent davlat iqtisodiyot universiteti",
      en: "Tashkent State University of Economics",
    },
    title: {
      uz: "Mahallani ijtimoiy-iqtisodiy qo'llab-quvvatlash va rivojlantirish",
      en: "Socio-Economic Support and Development of the Mahalla",
    },
    date: {
      uz: "IL-21101912-sonli fundamental loyiha · Katta ilmiy xodim",
      en: "Fundamental project No. IL-21101912 · Senior researcher",
    },
    desc: {
      uz: "Mahallani ijtimoiy-iqtisodiy qo'llab-quvvatlash va rivojlantirishning ilmiy-uslubiy hamda metodologik asoslarini takomillashtirish bo'yicha fundamental loyihada ishtirok etdim.",
      en: "I took part in a fundamental research project improving the scientific and methodological foundations for the socio-economic support and development of the mahalla.",
    },
  },
];
