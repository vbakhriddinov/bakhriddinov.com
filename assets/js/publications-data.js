// ==========================================================================
// ILMIY NASHRLAR RO'YXATI (qo'lda tahrirlanadi)
//
// Yangi maqola qo'shish uchun quyidagi ro'yxatga yangi obyekt qo'shing:
//
//   {
//     title: "Maqola sarlavhasi",
//     authors: "Bakhriddinov, V.",
//     venue: "Jurnal nomi, jild(son), sahifalar",
//     year: 2026,
//     type: "journal",            // "journal" | "chapter" | "other"
//     links: [
//       { label: "PDF", url: "https://..." },
//       { label: "DOI", url: "https://doi.org/..." }
//     ]
//   },
//
// desc (ixtiyoriy) — qisqacha tavsif ikki tilda:
//   desc: { uz: "...", en: "..." }
//
// Eslatma: ORCID profilingizda paydo bo'lgan yangi ishlar saytga avtomatik
// qo'shiladi (script.js dagi fetchOrcidWorks). Bu ro'yxatdagi yozuvlar
// ustuvor hisoblanadi — sarlavha mos kelsa, ORCID nusxasi ko'rsatilmaydi.
// ==========================================================================

var manualPublications = [
  {
    title: "Davlat korxonalarini raqamlashtirish orqali moliyaviy faoliyatni takomillashtirish",
    authors: "Choriyev F., Bakhriddinov, V.",
    venue: "Iqtisodiy taraqqiyot va tahlil",
    year: 2026,
    type: "journal",
    links: [
      {
        label: { uz: "Maqola", en: "Article" },
        url: "https://www.neliti.com/publications/723196/prospects-for-improving-the-efficiency-of-financial-activities-through-the-digit",
      },
    ],
  },
  {
    title: "O'zbekistonda mahalla institutlarining bandlikni ta'minlashdagi o'rni",
    authors: "Bakhriddinov, V.",
    venue: "Iqtisodiy taraqqiyot va tahlil",
    year: 2025,
    type: "journal",
    links: [],
  },
  {
    title: "Mahalla darajasida kambag'allik darajasini baholash",
    authors: "Bakhriddinov, V.",
    venue: "Iqtisodiy taraqqiyot va tahlil",
    year: 2025,
    type: "journal",
    links: [],
  },
  {
    title:
      "Forecasting and Assessing Economic Expenditures in the National Budget System Based on an Econometric Model",
    authors: "Bakhriddinov, V.",
    venue: "Sustainability, Growth and Innovations: Future Perspectives",
    year: 2025,
    type: "chapter",
    links: [],
  },
  {
    title:
      "Multidimensional Analysis of Poverty: an Integrated Approach to Addressing Poverty in the Digital Economy",
    authors: "Sitora, A., Nargiza, S., Bazarbay, B., & Bahriddinov, V.",
    venue: "Repository Antis Publisher",
    year: 2025,
    type: "other",
    links: [],
  },
  {
    title: "The Fusion of Inflation and Economic Growth: A Time Series Analysis",
    authors: "Hakimov, H., Bakhriddinov, V., Kodirov, U., & Nabieva, N.",
    venue: "Fusion: Practice and Applications, 15(2), pp. 112–120",
    year: 2024,
    type: "journal",
    desc: {
      uz: "2000–2022 yillar bo'yicha O'zbekiston ma'lumotlari asosida inflatsiya va iqtisodiy o'sish o'rtasidagi bog'liqlikni oddiy regressiya va chegara (threshold) regressiya modellari yordamida tahlil qilaman.",
      en: "I analyze the relationship between inflation and economic growth in Uzbekistan from 2000–2022 using simple regression and threshold regression models.",
    },
    links: [
      {
        label: { uz: "Maqola", en: "Article" },
        url: "https://www.americaspg.com/articleinfo/3/show/2678",
      },
    ],
  },
  {
    title:
      "The Nexus Between Inflation and Economic Growth in Uzbekistan: Threshold Regression Approach",
    authors: "Bakhriddinov, V.",
    venue: "Research Trend in Technology and Management, 1(1), pp. 1–12",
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
