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
//       { label: VIEW, url: "https://..." },
//       { label: "DOI", url: "https://doi.org/..." }
//     ]
//   },
//
// VIEW — "Ko'rish / View" tugmasi (quyida e'lon qilingan).
//
// MUHIM: havola HAR DOIM { label: "...", url: "https://..." } ko'rinishida
// bo'lishi kerak — yalang'och URL yozilsa, ro'yxat butunlay ochilmay qoladi.
// Har bir blokdan keyin vergul (,) turishi shart.
//
// Agar biror maqolaga qisqacha tavsif qo'shmoqchi bo'lsangiz, blok ichiga
// quyidagini yozing (ixtiyoriy):
//   desc: { uz: "...", en: "..." },
//
// Eslatma: ORCID profilingizda paydo bo'lgan yangi ishlar saytga avtomatik
// qo'shiladi (script.js dagi fetchOrcidWorks). Bu ro'yxatdagi yozuvlar
// ustuvor hisoblanadi — sarlavha mos kelsa, ORCID nusxasi ko'rsatilmaydi.
// ==========================================================================

var VIEW = { uz: "Ko'rish", en: "View" };

var manualPublications = [
  {
    title:
      "Sectoral Pass-Through, Diluted Aggregates: A Local Projection Analysis of Administered Energy Price Shocks in Uzbekistan",
    authors: "Bakhriddinov, V.",
    venue:
      "Mehnat iqtisodiyoti va inson kapitali, №1 (Maxsus son)",
    year: 2026,
    type: "journal",
    links: [
      {
        label: VIEW,
        url: "https://laboreconomics.uz/index.php/lehc/article/view/509",
      },
      {
        label: "DOI",
        url: "https://doi.org/10.67668/LEHC/special2026/509",
      },
      {
        label: "PDF",
        url: "https://laboreconomics.uz/index.php/lehc/article/download/509/503",
      },
    ],
  },
  {
    title:
      "Manifestation of External Risks in Small Open Economies: A Review of Theoretical and Empirical Studies",
    authors: "Bakhriddinov, V.",
    venue: "Nashrlar, 4(1), 6–9",
    year: 2026,
    type: "journal",
    links: [
      {
        label: VIEW,
        url: "https://www.sci-p.uz/index.php/editions/article/view/4773",
      },
      {
        label: "DOI",
        url: "https://doi.org/10.60078/2026-vol4-iss1-pp6-9",
      },
    ],
  },
  {
    title:
      "O'zbekistonda ayirboshlash kursining inflyatsiyaga o'tish ta'sirini baholash: ARDL yondashuvi",
    authors: "Bahriddinov, V.",
    venue: "Iqtisodiyot: tahlillar va prognozlar, №3(35), 18–29-b.",
    year: 2026,
    type: "journal",
    links: [
      { label: VIEW, url: "https://imrs.uz/journals/35" },
      { label: "PDF", url: "https://imrs.uz/files/journals/100802.pdf" },
    ],
  },
  {
    title:
      "O'zbekistonda valyuta kursining shakllanishi va uning inflatsiya darajasiga ta'siri mexanizmi",
    authors: "Matrizayev, Z., & Bahriddinov, V.",
    venue: "Yashil iqtisodiyot va taraqqiyot, 4(4)",
    year: 2026,
    type: "journal",
    links: [
      {
        label: VIEW,
        url: "https://yashil-iqtisodiyot-taraqqiyot.uz/journal/index.php/GED/article/view/10027",
      },
      {
        label: "DOI",
        url: "https://doi.org/10.5281/zenodo.19605275",
      },
    ],
  },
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
    links: [
      { label: VIEW, url: "https://imrs.uz/journals/26" },
      { label: "PDF", url: "https://imrs.uz/files/journals/274055.pdf" },
    ],
  },
  {
    title: "O'zbekistonda inflyatsiyaning determinantlari tahlili: empirik yondashuv",
    authors: "Bahriddinov, V.",
    venue: "Scientific Journal of International Finance & Accounting, Issue 5",
    year: 2022,
    type: "journal",
    links: [
      { label: VIEW, url: "https://interfinance.tsue.uz/?p=2016" },
      {
        label: "PDF",
        url: "https://interfinance.tsue.uz/wp-content/uploads/2022/11/12%D0%92_%D0%90_%D0%91%D0%90%D2%B2%D0%A0%D0%98%D0%94%D0%94%D0%98%D0%9D%D0%9E%D0%92-1.pdf",
      },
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
