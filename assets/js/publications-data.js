// ==========================================================================
// ILMIY NASHRLAR RO'YXATI (qo'lda tahrirlanadi)
//
// Yangi maqola qo'shish uchun ro'yxat BOSHIGA yangi blok qo'shing:
//
//   {
//     title: "Maqola sarlavhasi",
//     authors: "Bakhriddinov, V.",
//     venue: "Jurnal nomi, jild(son), sahifalar",
//     year: 2026,
//     type: "journal",            // "journal" | "chapter" | "other"
//     links: [
//       { label: { uz: "Ko'rish", en: "View" }, url: "https://..." },
//       { label: "DOI", url: "https://doi.org/..." }
//     ]
//   },
//
// MUHIM: havola HAR DOIM { label: "...", url: "https://..." } ko'rinishida
// bo'lishi kerak — yalang'och URL yozilsa, ro'yxat butunlay ochilmay qoladi.
// Har bir blokdan keyin vergul (,) turishi shart.
//
// desc (ixtiyoriy) — qisqacha tavsif ikki tilda:
//   desc: { uz: "...", en: "..." }
//
// Eslatma: ORCID profilingizda paydo bo'lgan yangi ishlar saytga avtomatik
// qo'shiladi (script.js dagi fetchOrcidWorks). Bu ro'yxatdagi yozuvlar
// ustuvor hisoblanadi — sarlavha mos kelsa, ORCID nusxasi ko'rsatilmaydi.
// ==========================================================================

var VIEW = { uz: "Ko'rish", en: "View" };

var manualPublications = [
  {
    title:
      "Davlat korxonalarini raqamlashtirish orqali moliyaviy faoliyat samaradorligini oshirish istiqbollari",
    authors: "Choriyev, F., & Bakhriddinov, V.",
    venue: "Iqtisodiy taraqqiyot va tahlil, 4(3), 55–62",
    year: 2026,
    type: "journal",
    links: [
      {
        label: VIEW,
        url: "https://www.neliti.com/publications/723196/prospects-for-improving-the-efficiency-of-financial-activities-through-the-digit",
      },
      {
        label: "DOI",
        url: "https://doi.org/10.60078/2992-877X-2026-vol4-iss3-pp55-62",
      },
    ],
  },
  {
    title:
      "O'zbekistonda mahalla institutlarining bandlikni ta'minlashdagi rolini kuchaytirish yo'nalishlari",
    authors: "Bahriddinov, V.",
    venue: "Iqtisodiy taraqqiyot va tahlil, 3(11), 38–45",
    year: 2025,
    type: "journal",
    links: [
      {
        label: VIEW,
        url: "https://doi.org/10.60078/2992-877X-2025-vol3-iss11-pp38-45",
      },
    ],
  },
  {
    title:
      "Mahalla darajasida kambag'allik darajasini baholash metodologiyasini takomillashtirish",
    authors: "Bahriddinov, V.",
    venue: "Iqtisodiy taraqqiyot va tahlil, 3(10), 31–40",
    year: 2025,
    type: "journal",
    links: [
      {
        label: VIEW,
        url: "https://doi.org/10.60078/2992-877X-2025-vol3-iss10-pp31-40",
      },
    ],
  },
  {
    title: "Assessing Country-Specific Macroeconomic and Financial Risks: An Empirical Approach",
    authors: "Bakhriddinov, V., Hakimov, H., Khasanov, S., Qodirov, U., & Nabieva, N.",
    venue: "International Journal of Research Publication and Reviews",
    year: 2025,
    type: "journal",
    desc: {
      uz: "Mamlakatlarga xos makroiqtisodiy va moliyaviy xatarlarni empirik baholash usullari — AL-8023082021-sonli loyiha natijalari asosida.",
      en: "An empirical approach to assessing country-specific macroeconomic and financial risks, based on the results of project No. AL-8023082021.",
    },
    links: [
      { label: VIEW, url: "https://doi.org/10.5281/zenodo.17845196" },
    ],
  },
  {
    title:
      "Multidimensional Analysis of Poverty: an Integrated Approach to Addressing Poverty in the Digital Economy",
    authors: "Amirdjanova, S., Shayusupova, N., Berkinov, B., & Bahriddinov, V.",
    venue: "American Journal of Economics and Business Management, 8(3)",
    year: 2025,
    type: "journal",
    links: [
      {
        label: VIEW,
        url: "https://globalresearchnetwork.us/index.php/ajebm/article/view/3419",
      },
    ],
  },
  {
    title:
      "Forecasting and Assessing Economic Expenditures in the National Budget System Based on an Econometric Model",
    authors: "Bakhriddinov, V.",
    venue:
      "Sustainability, Growth and Innovations: Future Perspectives of Economics, Business and Education",
    year: 2025,
    type: "chapter",
    links: [],
  },
  {
    title: "Evaluation of Wage-Inflation Association: Evidence from Uzbekistan",
    authors: "Bakhriddinov, V.",
    venue: "Journal of Sustainable Development and Green Technology, 4(2), 54–61",
    year: 2024,
    type: "journal",
    desc: {
      uz: "Ish haqi o'sishining O'zbekistonda inflatsiyaga ta'sirini OLS modeli yordamida baholayman va narxlar darajasiga indeksatsiya bo'yicha tavsiyalar beraman.",
      en: "I evaluate how wage growth affects inflation in Uzbekistan using an OLS model and offer recommendations on indexation to the price level.",
    },
    links: [
      { label: VIEW, url: "https://doi.org/10.54216/JSDGT.040206" },
    ],
  },
  {
    title: "The Fusion of Inflation and Economic Growth: A Time Series Analysis",
    authors: "Hakimov, H., Bakhriddinov, V., Kodirov, U., & Nabieva, N.",
    venue: "Fusion: Practice and Applications, 15(2), 112–120",
    year: 2024,
    type: "journal",
    desc: {
      uz: "2000–2022 yillar bo'yicha O'zbekiston ma'lumotlari asosida inflatsiya va iqtisodiy o'sish o'rtasidagi bog'liqlikni oddiy regressiya va chegara (threshold) regressiya modellari yordamida tahlil qilaman.",
      en: "I analyze the relationship between inflation and economic growth in Uzbekistan from 2000–2022 using simple regression and threshold regression models.",
    },
    links: [
      { label: VIEW, url: "https://www.americaspg.com/articleinfo/3/show/2678" },
      { label: "DOI", url: "https://doi.org/10.54216/FPA.150210" },
    ],
  },
  {
    title: "Mahallani ijtimoiy-iqtisodiy qo'llab-quvvatlash jamg'armasi: tahlil va prognoz",
    authors: "Bahriddinov, V.",
    venue: "Iqtisodiyot: tahlillar va prognozlar, №4(28), 13–21-b.",
    year: 2024,
    type: "journal",
    desc: {
      uz: "O'zbekistonda mahallani ijtimoiy-iqtisodiy qo'llab-quvvatlash jamg'armasi tushum va xarajatlarini tahlil qilib, VAR (1) modeli yordamida qisqa muddatli prognoz amalga oshiraman hamda hududiy nomutanosibliklar bo'yicha tavsiyalar beraman.",
      en: "I analyze the revenues and expenditures of Uzbekistan's Mahalla Socio-Economic Support Fund, produce a short-term forecast using a VAR (1) model, and offer recommendations on the regional disparities identified.",
    },
    links: [
      { label: VIEW, url: "https://imrs.uz/journals/28" },
      { label: "PDF", url: "https://imrs.uz/files/journals/333773.pdf" },
    ],
  },
  {
    title: "O'zbekistonda valyuta ayirboshlash kursini o'rta muddatli prognozlash",
    authors: "Bahriddinov, V.",
    venue: "Iqtisodiyot: tahlillar va prognozlar, №2(26), 15–23-b.",
    year: 2024,
    type: "journal",
    desc: {
      uz: "Milliy valyutaning AQSh dollariga nisbatan ayirboshlash kursini ARIMA (1.1.1) va VAR (1) modellari yordamida o'rta muddatga prognozlayman; prognoz aniqligi 97 foizdan yuqori bo'lib, devalvatsiyani pasaytirish bo'yicha tavsiyalar ishlab chiqilgan.",
      en: "I produce medium-term forecasts of the national currency's exchange rate against the US dollar using ARIMA (1.1.1) and VAR (1) models, with overall forecast accuracy above 97 percent, and develop recommendations for reducing devaluation.",
    },
    links: [
      { label: VIEW, url: "https://imrs.uz/journals/26" },
      { label: "PDF", url: "https://imrs.uz/files/journals/274055.pdf" },
    ],
  },
  {
    title:
      "The Nexus Between Inflation and Economic Growth in Uzbekistan: Threshold Regression Approach",
    authors: "Bakhriddinov, V.",
    venue: "Research Trend in Technology and Management, 1(1), 1–12",
    year: 2022,
    type: "journal",
    links: [],
  },
  {
    title: "Inflation and Economic Growth in Uzbekistan: Is There Any Relationship?",
    authors: "Bakhriddinov, V.",
    venue: "",
    year: 2022,
    type: "other",
    links: [],
  },
];
