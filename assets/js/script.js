// ==========================================================================
// Academic personal website — shared script
// ==========================================================================

var translations = {
  "nav.home": { uz: "Bosh sahifa", en: "Home" },
  "nav.about": { uz: "Men haqimda", en: "About" },
  "nav.research": { uz: "Tadqiqotlar", en: "Research" },
  "nav.education": { uz: "Ta'lim", en: "Education" },
  "nav.projects": { uz: "Loyihalar", en: "Projects" },
  "nav.publications": { uz: "Ilmiy nashrlar", en: "Publications" },
  "nav.contact": { uz: "Bog'lanish", en: "Contact" },

  "footer.location": { uz: "Toshkent, O'zbekiston", en: "Tashkent, Uzbekistan" },

  // ---- Home page ----
  "home.pageTitle": {
    uz: "Vikorjon A. Bakhriddinov | Iqtisod fanlari bo'yicha PhD, dotsent",
    en: "Vikorjon A. Bakhriddinov | PhD in Economics, Associate Professor",
  },
  "home.pageDesc": {
    uz: "Bahriddinov Viqorjon (Vikorjon A. Bakhriddinov) — Toshkent davlat iqtisodiyot universiteti dotsenti, makroiqtisodiy siyosat va inflatsiyani targetlash bo'yicha tadqiqotchi.",
    en: "Vikorjon A. Bakhriddinov — Associate Professor at Tashkent State University of Economics, researching macroeconomic policy and inflation targeting.",
  },
  "home.hero.tagline": {
    uz: "Makroiqtisodiy siyosat &middot; Inflatsiyani targetlash &middot; Monetar va fiskal siyosat",
    en: "Macroeconomic Policy &middot; Inflation Targeting &middot; Monetary &amp; Fiscal Policy",
  },
  "home.hero.name": {
    uz: "Bahriddinov Viqorjon Akbar o'g'li",
    en: "Vikorjon A. Bakhriddinov",
  },
  "home.hero.title": {
    uz: "Iqtisod fanlari bo'yicha PhD, dotsent (Associate Professor)",
    en: "PhD in Economics, Associate Professor",
  },
  "home.hero.institution": {
    uz: "Makroiqtisodiy siyosat va prognozlashtirish kafedrasi, Toshkent davlat iqtisodiyot universiteti",
    en: "Department of Macroeconomic Policy and Forecasting, Tashkent State University of Economics",
  },
  "home.hero.bio": {
    uz: "Men — Bahriddinov Viqorjon (ingliz tilida Vikorjon A. Bakhriddinov), makroiqtisodiy siyosat, inflatsiyani targetlash va institutsional iqtisodiyot yo'nalishlarida tadqiqot olib boradigan iqtisodchi va o'qituvchiman. Bakalavriat, magistratura va PhD ta'limimning barchasini Toshkent davlat iqtisodiyot universitetida olganman.",
    en: "I am Vikorjon A. Bakhriddinov (Bahriddinov Viqorjon), an economist and lecturer researching macroeconomic policy, inflation targeting, and institutional economics. I completed my bachelor's, master's, and PhD studies at Tashkent State University of Economics.",
  },
  "home.hero.viewPublications": { uz: "Nashrlarni ko'rish", en: "View Publications" },
  "home.hero.getInTouch": { uz: "Bog'lanish", en: "Get in Touch" },

  "home.interests.eyebrow": { uz: "Tadqiqot yo'nalishi", en: "Research Focus" },
  "home.interests.title": { uz: "Asosiy ilmiy qiziqishlarim", en: "My Main Research Interests" },
  "home.interests.card1.title": { uz: "Makroiqtisodiy siyosat", en: "Macroeconomic Policy" },
  "home.interests.card1.desc": {
    uz: "Milliy iqtisodiyot barqarorligini ta'minlovchi makroiqtisodiy siyosat vositalarini tahlil qilaman.",
    en: "I analyze macroeconomic policy tools that help ensure national economic stability.",
  },
  "home.interests.card2.title": { uz: "Inflatsiyani targetlash", en: "Inflation Targeting" },
  "home.interests.card2.desc": {
    uz: "O'zbekistonda inflatsiyani targetlash rejimining iqtisodiy o'sish va aholi turmush darajasiga ta'sirini baholayman.",
    en: "I evaluate the impact of Uzbekistan's inflation targeting regime on economic growth and living standards.",
  },
  "home.interests.card3.title": { uz: "Monetar va fiskal siyosat", en: "Monetary &amp; Fiscal Policy" },
  "home.interests.card3.desc": {
    uz: "Monetar va fiskal siyosat choralarining institutsional asoslari va samaradorligini o'rganaman.",
    en: "I study the institutional foundations and effectiveness of monetary and fiscal policy measures.",
  },

  "home.pubs.eyebrow": { uz: "So'nggi ishlar", en: "Recent Work" },
  "home.pubs.title": { uz: "So'nggi nashrlarim", en: "My Latest Publications" },
  "home.pubs.viewAll": { uz: "Barcha nashrlarni ko'rish", en: "View All Publications" },

  "home.grants.eyebrow": { uz: "Grantlar", en: "Grants" },
  "home.grants.title": { uz: "Ilmiy loyihalarim", en: "My Research Projects" },
  "home.grants.card1.title": {
    uz: "Mamlakatlarga xos xatarlarni tasniflash tizimining milliy modeli",
    en: "National Model for the Country Risk Classification System",
  },
  "home.grants.card1.desc": {
    uz: "AL-8023082021-sonli amaliy loyiha — Iqtisodiy hamkorlik va taraqqiyot tashkiloti indikatorlari asosida O'zbekiston uchun milliy model ishlab chiqdim. Loyiha menejeriman.",
    en: "Applied project No. AL-8023082021 — I developed a national model for Uzbekistan based on OECD indicators. I serve as project manager.",
  },
  "home.grants.card2.title": {
    uz: "Mahallani ijtimoiy-iqtisodiy qo'llab-quvvatlash va rivojlantirish",
    en: "Socio-Economic Support and Development of the Mahalla",
  },
  "home.grants.card2.desc": {
    uz: "IL-21101912-sonli fundamental loyiha — mahallani ijtimoiy-iqtisodiy qo'llab-quvvatlash va rivojlanishining ilmiy-uslubiy va metodologik asoslarini takomillashtirdim. Katta ilmiy xodimman.",
    en: "Fundamental project No. IL-21101912 — I improved the scientific and methodological foundations for the socio-economic support and development of the mahalla. I serve as senior researcher.",
  },
  "home.grants.viewAll": { uz: "Barcha loyihalarni ko'rish", en: "View All Projects" },

  // ---- About page ----
  "about.pageTitle": {
    uz: "Men haqimda | Vikorjon A. Bakhriddinov",
    en: "About Me | Vikorjon A. Bakhriddinov",
  },
  "about.pageDesc": {
    uz: "Bahriddinov Viqorjon haqida — tarjimai hol va ish faoliyati.",
    en: "About Vikorjon A. Bakhriddinov — biography and professional experience.",
  },
  "about.eyebrow": { uz: "Men haqimda", en: "About Me" },
  "about.title": { uz: "Tarjimai hol", en: "Biography" },
  "about.bio1": {
    uz: "Men, Bahriddinov Viqorjon Akbar o'g'li (ingliz tilida — Vikorjon A. Bakhriddinov), Samarqand viloyatida tug'ilganman. Bakalavriat va magistratura ta'limimni, shuningdek iqtisod fanlari bo'yicha falsafa doktori (PhD) ilmiy darajasini Toshkent davlat iqtisodiyot universitetida olganman.",
    en: "I, Vikorjon A. Bakhriddinov (Bahriddinov Viqorjon Akbar o'g'li in Uzbek), was born in the Samarkand region. I completed my bachelor's and master's studies, as well as my PhD in Economics, at Tashkent State University of Economics.",
  },
  "about.bio2": {
    uz: "Hozirda Toshkent davlat iqtisodiyot universiteti \"Makroiqtisodiy siyosat va prognozlashtirish\" kafedrasida dotsent (Associate Professor) lavozimida faoliyat yuritaman. Ilmiy faoliyatim makroiqtisodiy siyosat, inflatsiyani targetlash, monetar va fiskal siyosat hamda institutsionalizm yo'nalishlarini qamrab oladi.",
    en: "I currently work as an Associate Professor at the Department of Macroeconomic Policy and Forecasting, Tashkent State University of Economics. My research covers macroeconomic policy, inflation targeting, monetary and fiscal policy, and institutionalism.",
  },
  "about.bio3": {
    uz: "Bir qator xalqaro va milliy ilmiy loyihalarda ishtirok etganman, jumladan amaliy loyihada loyiha menejeri va fundamental loyihada katta ilmiy xodim sifatida faoliyat yuritganman.",
    en: "I have taken part in several international and national research projects, including serving as project manager for an applied project and senior researcher for a fundamental project.",
  },
  "about.timeline.eyebrow": { uz: "Faoliyat", en: "Career" },
  "about.timeline.title": { uz: "Ish va ilmiy faoliyatim", en: "My Work &amp; Research Experience" },

  "about.item1.period": { uz: "Hozirgi", en: "Present" },
  "about.item1.title": { uz: "Dotsent (Associate Professor)", en: "Associate Professor" },
  "about.item1.org": {
    uz: "Makroiqtisodiy siyosat va prognozlashtirish kafedrasi, Toshkent davlat iqtisodiyot universiteti",
    en: "Department of Macroeconomic Policy and Forecasting, Tashkent State University of Economics",
  },
  "about.item1.desc": {
    uz: "Bakalavriat va magistratura bosqichlarida makroiqtisodiyot yo'nalishidagi fanlarni o'qitaman va makroiqtisodiy siyosat bo'yicha tadqiqotlar olib boraman.",
    en: "I teach macroeconomics courses at the bachelor's and master's levels and conduct research on macroeconomic policy.",
  },
  "about.item2.period": { uz: "Loyiha menejeri", en: "Project Manager" },
  "about.item2.title": { uz: "AL-8023082021-sonli amaliy loyiha", en: "Applied Project No. AL-8023082021" },
  "about.item2.org": { uz: "Toshkent davlat iqtisodiyot universiteti", en: "Tashkent State University of Economics" },
  "about.item2.desc": {
    uz: "Iqtisodiy hamkorlik va taraqqiyot tashkiloti indikatorlari asosida mamlakatlarga xos xatarlarni tasniflash tizimidagi o'rnini baholashning O'zbekiston uchun milliy modelini ishlab chiqdim.",
    en: "I developed a national model for assessing Uzbekistan's position in the country risk classification system, based on OECD indicators.",
  },
  "about.item3.period": { uz: "Katta ilmiy xodim", en: "Senior Researcher" },
  "about.item3.title": { uz: "IL-21101912-sonli fundamental loyiha", en: "Fundamental Project No. IL-21101912" },
  "about.item3.org": { uz: "Toshkent davlat iqtisodiyot universiteti", en: "Tashkent State University of Economics" },
  "about.item3.desc": {
    uz: "Mahallani ijtimoiy-iqtisodiy qo'llab-quvvatlash va rivojlanishining ilmiy-uslubiy va metodologik asoslarini takomillashtirdim.",
    en: "I improved the scientific and methodological foundations for the socio-economic support and development of the mahalla.",
  },

  // ---- Research page ----
  "research.pageTitle": { uz: "Tadqiqotlar | Vikorjon A. Bakhriddinov", en: "Research | Vikorjon A. Bakhriddinov" },
  "research.pageDesc": {
    uz: "Bahriddinov Viqorjonning tadqiqot yo'nalishlari — makroiqtisodiy siyosat, inflatsiyani targetlash, monetar va fiskal siyosat.",
    en: "Vikorjon A. Bakhriddinov's research areas — macroeconomic policy, inflation targeting, monetary and fiscal policy.",
  },
  "research.eyebrow": { uz: "Tadqiqot dasturi", en: "Research Program" },
  "research.title": { uz: "Tadqiqotlarim", en: "My Research" },
  "research.desc": {
    uz: "Tadqiqotlarim O'zbekistonda makroiqtisodiy barqarorlikni ta'minlovchi siyosat vositalarini, xususan inflatsiyani targetlash rejimini chuqur o'rganishga qaratilgan.",
    en: "My research focuses on the policy tools that ensure macroeconomic stability in Uzbekistan, with particular attention to the inflation targeting regime.",
  },
  "research.phd.title": { uz: "PhD mavzusi", en: "PhD Topic" },
  "research.phd.desc": {
    uz: "«O'zbekistonda inflatsiyani targetlash rejimini amalga oshirishning iqtisodiy o'sishga ta'sirini baholash» — Toshkent davlat iqtisodiyot universiteti.",
    en: "\"Assessing the Impact of Implementing an Inflation Targeting Regime on Economic Growth in Uzbekistan\" — Tashkent State University of Economics.",
  },
  "research.current.title": { uz: "Hozirgi tadqiqot mavzusi", en: "Current Research Topic" },
  "research.current.desc": {
    uz: "«Tashqi xatarlarning makroiqtisodiy barqarorlikka ta'sirini baholash» — davom etayotgan tadqiqot yo'nalishim.",
    en: "\"Assessing the Impact of External Risks on Macroeconomic Stability\" — my ongoing research direction.",
  },
  "research.areas.eyebrow": { uz: "Yo'nalishlar", en: "Areas" },
  "research.areas.title": { uz: "Asosiy ilmiy qiziqishlarim", en: "My Main Research Interests" },
  "research.card1.title": { uz: "Makroiqtisodiy siyosat", en: "Macroeconomic Policy" },
  "research.card1.desc": {
    uz: "Milliy iqtisodiyotning barqaror rivojlanishini ta'minlovchi makroiqtisodiy siyosat vositalari va ularning samaradorligini tahlil qilaman.",
    en: "I analyze macroeconomic policy tools and their effectiveness in ensuring the sustainable development of the national economy.",
  },
  "research.card2.title": { uz: "Inflatsiyani targetlash", en: "Inflation Targeting" },
  "research.card2.desc": {
    uz: "O'zbekiston markaziy banki tomonidan qo'llanilayotgan inflatsiyani targetlash rejimining iqtisodiy o'sish va aholi turmush darajasiga ta'sirini baholayman.",
    en: "I assess the impact of the inflation targeting regime applied by the Central Bank of Uzbekistan on economic growth and living standards.",
  },
  "research.card3.title": { uz: "Monetar siyosat", en: "Monetary Policy" },
  "research.card3.desc": {
    uz: "Markaziy bank monetar siyosat vositalarining narxlar barqarorligi va moliyaviy barqarorlikka ta'sirini o'rganaman.",
    en: "I study the impact of the central bank's monetary policy tools on price stability and financial stability.",
  },
  "research.card4.title": { uz: "Fiskal siyosat va institutsionalizm", en: "Fiscal Policy &amp; Institutionalism" },
  "research.card4.desc": {
    uz: "Fiskal siyosat choralarining institutsional asoslari, davlat byudjeti xarajatlarini prognozlash va baholash usullarini takomillashtiraman.",
    en: "I work on improving the institutional foundations of fiscal policy measures and the methods used to forecast and assess state budget expenditures.",
  },

  // ---- Education page ----
  "education.pageTitle": { uz: "Ta'lim | Vikorjon A. Bakhriddinov", en: "Education | Vikorjon A. Bakhriddinov" },
  "education.pageDesc": {
    uz: "Bahriddinov Viqorjonning ta'lim yo'li va o'qituvchilik faoliyati.",
    en: "Vikorjon A. Bakhriddinov's educational path and teaching activity.",
  },
  "education.eyebrow": { uz: "Ta'lim", en: "Education" },
  "education.title": { uz: "Ta'lim yo'lim", en: "My Educational Path" },
  "education.phd.period": { uz: "PhD", en: "PhD" },
  "education.phd.title": { uz: "Iqtisod fanlari bo'yicha falsafa doktori (PhD)", en: "PhD in Economics" },
  "education.phd.org": { uz: "Toshkent davlat iqtisodiyot universiteti", en: "Tashkent State University of Economics" },
  "education.phd.desc": {
    uz: "Dissertatsiya mavzusi: «O'zbekistonda inflatsiyani targetlash rejimini amalga oshirishning iqtisodiy o'sishga ta'sirini baholash».",
    en: "Dissertation topic: \"Assessing the Impact of Implementing an Inflation Targeting Regime on Economic Growth in Uzbekistan.\"",
  },
  "education.master.period": { uz: "Magistratura", en: "Master's" },
  "education.master.title": { uz: "Iqtisodiyot yo'nalishi bo'yicha magistr", en: "Master's Degree in Economics" },
  "education.master.org": { uz: "Toshkent davlat iqtisodiyot universiteti", en: "Tashkent State University of Economics" },
  "education.bachelor.period": { uz: "Bakalavriat", en: "Bachelor's" },
  "education.bachelor.title": { uz: "Iqtisodiyot yo'nalishi bo'yicha bakalavr", en: "Bachelor's Degree in Economics" },
  "education.bachelor.org": { uz: "Toshkent davlat iqtisodiyot universiteti", en: "Tashkent State University of Economics" },
  "education.teach.eyebrow": { uz: "O'qituvchilik faoliyatim", en: "My Teaching" },
  "education.teach.title": { uz: "O'qitadigan fanlarim", en: "Courses I Teach" },
  "education.teach.bachelorGroup": { uz: "Bakalavriat", en: "Bachelor's" },
  "education.teach.masterGroup": { uz: "Magistratura", en: "Master's" },
  "education.course.institutional": { uz: "Institutsional iqtisodiyot", en: "Institutional Economics" },
  "education.course.macro": { uz: "Makroiqtisodiyot", en: "Macroeconomics" },
  "education.course.dynamicMacro": { uz: "Dinamik makroiqtisodiyot", en: "Dynamic Macroeconomics" },
  "education.course.macro2": { uz: "Makroiqtisodiyot-2", en: "Macroeconomics-2" },

  // ---- Projects page ----
  "projects.pageTitle": { uz: "Loyihalar | Vikorjon A. Bakhriddinov", en: "Projects | Vikorjon A. Bakhriddinov" },
  "projects.pageDesc": {
    uz: "Bahriddinov Viqorjon ishtirok etgan ilmiy loyihalar va grantlar.",
    en: "Research projects and grants Vikorjon A. Bakhriddinov has taken part in.",
  },
  "projects.eyebrow": { uz: "Ilmiy faoliyat", en: "Research Activity" },
  "projects.title": { uz: "Loyihalarim va grantlarim", en: "My Projects &amp; Grants" },
  "projects.desc": {
    uz: "Ishtirok etgan amaliy va fundamental ilmiy loyihalarim.",
    en: "The applied and fundamental research projects I have taken part in.",
  },
  "projects.card1.title": {
    uz: "Mamlakatlarga xos xatarlarni tasniflash tizimining milliy modeli",
    en: "National Model for the Country Risk Classification System",
  },
  "projects.card1.desc": {
    uz: "Iqtisodiy hamkorlik va taraqqiyot tashkiloti (OECD) indikatorlari asosida \"Mamlakatlarga xos xatarlarni tasniflash tizimi\"dagi O'zbekistonning o'rnini baholovchi milliy modelni ishlab chiqdim.",
    en: "I developed a national model assessing Uzbekistan's position in the \"Country Risk Classification System\" based on OECD indicators.",
  },
  "projects.card1.tag1": { uz: "Amaliy loyiha", en: "Applied Project" },
  "projects.card1.tag2": { uz: "Loyiha menejeri", en: "Project Manager" },
  "projects.card2.title": {
    uz: "Mahallani ijtimoiy-iqtisodiy qo'llab-quvvatlash va rivojlantirish",
    en: "Socio-Economic Support and Development of the Mahalla",
  },
  "projects.card2.desc": {
    uz: "Mahallani ijtimoiy-iqtisodiy qo'llab-quvvatlash va rivojlanishining ilmiy-uslubiy va metodologik asoslarini takomillashtirdim.",
    en: "I improved the scientific and methodological foundations for the socio-economic support and development of the mahalla.",
  },
  "projects.card2.tag1": { uz: "Fundamental loyiha", en: "Fundamental Project" },
  "projects.card2.tag2": { uz: "Katta ilmiy xodim", en: "Senior Researcher" },

  // ---- Publications page ----
  "publications.pageTitle": { uz: "Ilmiy nashrlar | Vikorjon A. Bakhriddinov", en: "Publications | Vikorjon A. Bakhriddinov" },
  "publications.pageDesc": {
    uz: "Bahriddinov Viqorjonning jurnal maqolalari va boshqa ilmiy nashrlari.",
    en: "Vikorjon A. Bakhriddinov's journal articles and other academic publications.",
  },
  "publications.eyebrow": { uz: "Tadqiqot natijalari", en: "Research Output" },
  "publications.title": { uz: "Ilmiy nashrlarim", en: "My Publications" },
  "publications.desc": {
    uz: "Jurnal maqolalari va boshqa ilmiy nashrlarimning ro'yxati, eng yangisidan boshlab. To'liq va yangilanib turadigan ro'yxatni <a href=\"https://scholar.google.com/citations?user=NvuegasAAAAJ&hl=ru\">Google Scholar</a> va <a href=\"https://orcid.org/0000-0002-9169-5316\">ORCID</a> profillarimda ko'rishingiz mumkin.",
    en: "A list of my journal articles and other publications, newest first. You can find the full, continuously updated list on my <a href=\"https://scholar.google.com/citations?user=NvuegasAAAAJ&hl=ru\">Google Scholar</a> and <a href=\"https://orcid.org/0000-0002-9169-5316\">ORCID</a> profiles.",
  },
  "publications.filter.all": { uz: "Barchasi", en: "All" },
  "publications.filter.journal": { uz: "Jurnal maqolasi", en: "Journal Article" },
  "publications.filter.chapter": { uz: "Kitob bo'limi", en: "Book Chapter" },
  "publications.filter.other": { uz: "Boshqa", en: "Other" },
  "publications.tag.journal": { uz: "Jurnal maqolasi", en: "Journal Article" },
  "publications.tag.chapter": { uz: "Kitob bo'limi", en: "Book Chapter" },
  "publications.tag.other": { uz: "Boshqa", en: "Other" },
  "publications.item5.desc": {
    uz: "2000–2022 yillar bo'yicha O'zbekiston ma'lumotlari asosida inflatsiya va iqtisodiy o'sish o'rtasidagi bog'liqlikni oddiy regressiya va chegara (threshold) regressiya modellari yordamida tahlil qilaman.",
    en: "I analyze the relationship between inflation and economic growth in Uzbekistan from 2000–2022 using simple regression and threshold regression models.",
  },
  "publications.linkArticle": { uz: "Maqola", en: "Article" },

  // ---- Contact page ----
  "contact.pageTitle": { uz: "Bog'lanish | Vikorjon A. Bakhriddinov", en: "Contact | Vikorjon A. Bakhriddinov" },
  "contact.pageDesc": {
    uz: "Bahriddinov Viqorjon bilan bog'lanish uchun aloqa ma'lumotlari va forma.",
    en: "Contact details and a message form to reach Vikorjon A. Bakhriddinov.",
  },
  "contact.eyebrow": { uz: "Bog'lanish", en: "Contact" },
  "contact.title": { uz: "Aloqa", en: "Contact" },
  "contact.desc": {
    uz: "Hamkorlik, taklifnomalar yoki tadqiqotlarim haqida savollar bo'yicha bemalol murojaat qiling.",
    en: "Feel free to reach out regarding collaboration, invitations, or questions about my research.",
  },
  "contact.detailsTitle": { uz: "Aloqa ma'lumotlarim", en: "My Contact Details" },
  "contact.labelEmail": { uz: "Elektron pochta", en: "Email" },
  "contact.labelInstitution": { uz: "Muassasa", en: "Institution" },
  "contact.labelLocation": { uz: "Manzil", en: "Location" },
  "contact.labelWebsite": { uz: "Veb-sayt", en: "Website" },
  "contact.institutionValue": {
    uz: "Toshkent davlat iqtisodiyot universiteti",
    en: "Tashkent State University of Economics",
  },
  "contact.locationValue": { uz: "Toshkent, O'zbekiston", en: "Tashkent, Uzbekistan" },
  "contact.profilesTitle": { uz: "Ilmiy profillarim", en: "My Academic Profiles" },
  "contact.formTitle": { uz: "Xabar yuborish", en: "Send a Message" },
  "contact.labelName": { uz: "Ism", en: "Name" },
  "contact.labelEmailForm": { uz: "Elektron pochta", en: "Email" },
  "contact.labelSubject": { uz: "Mavzu", en: "Subject" },
  "contact.labelMessage": { uz: "Xabar", en: "Message" },
  "contact.sendButton": { uz: "Xabar yuborish", en: "Send Message" },
  "contact.formNote": {
    uz: "Bu tugma xabar oldindan to'ldirilgan holda pochta dasturingizni ochadi.",
    en: "This button opens your email client with the message pre-filled.",
  },
  "contact.formStatus": {
    uz: "Elektron pochta dasturingiz ochilmoqda...",
    en: "Opening your email client...",
  },
};

document.addEventListener("DOMContentLoaded", function () {
  initMobileNav();
  highlightActiveNavLink();
  initPublicationFilters();
  initContactForm();
  setFooterYear();
  initLanguageSwitch();
});

// Mobile hamburger menu toggle
function initMobileNav() {
  var toggle = document.querySelector(".nav-toggle");
  var menu = document.querySelector(".nav-menu");
  if (!toggle || !menu) return;

  toggle.addEventListener("click", function () {
    var isOpen = menu.classList.toggle("is-open");
    toggle.classList.toggle("is-open", isOpen);
    toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });

  menu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      menu.classList.remove("is-open");
      toggle.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Highlight the nav link matching the current page (data-page on <body>)
function highlightActiveNavLink() {
  var page = document.body.getAttribute("data-page");
  if (!page) return;

  document.querySelectorAll(".nav-menu a[data-page]").forEach(function (link) {
    if (link.getAttribute("data-page") === page) {
      link.classList.add("active");
    }
  });
}

// Publications page: filter cards by type
function initPublicationFilters() {
  var filterBar = document.querySelector(".filter-bar");
  if (!filterBar) return;

  var buttons = filterBar.querySelectorAll(".filter-btn");
  var items = document.querySelectorAll(".publication-item");

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      buttons.forEach(function (b) {
        b.classList.remove("active");
      });
      button.classList.add("active");

      var type = button.getAttribute("data-filter");

      items.forEach(function (item) {
        var matches = type === "all" || item.getAttribute("data-type") === type;
        item.style.display = matches ? "" : "none";
      });
    });
  });
}

// Contact page: build a mailto: link from the form fields
function initContactForm() {
  var form = document.querySelector(".contact-form");
  if (!form) return;

  var status = form.querySelector(".form-status");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    var name = form.querySelector("#name").value.trim();
    var email = form.querySelector("#email").value.trim();
    var subject = form.querySelector("#subject").value.trim();
    var message = form.querySelector("#message").value.trim();
    var recipient = form.getAttribute("data-recipient") || "";

    var body = message + "\n\n— " + name + " (" + email + ")";
    var mailto =
      "mailto:" +
      recipient +
      "?subject=" +
      encodeURIComponent(subject) +
      "&body=" +
      encodeURIComponent(body);

    window.location.href = mailto;

    if (status) {
      var lang = (window.__currentLang) || "uz";
      status.textContent = translations["contact.formStatus"][lang];
      status.classList.add("visible");
    }
  });
}

// Footer: keep the copyright year current
function setFooterYear() {
  var yearEl = document.querySelector("[data-year]");
  if (!yearEl) return;
  yearEl.textContent = new Date().getFullYear();
}

// Bilingual UZ/EN support: swap text via data-i18n attributes
function initLanguageSwitch() {
  var buttons = document.querySelectorAll(".lang-switch button");
  if (buttons.length === 0) return;

  var stored = window.localStorage.getItem("site-lang");
  var lang = stored === "en" || stored === "uz" ? stored : "uz";

  applyLanguage(lang);

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      var next = button.getAttribute("data-lang");
      window.localStorage.setItem("site-lang", next);
      applyLanguage(next);
    });
  });
}

function applyLanguage(lang) {
  window.__currentLang = lang;
  document.documentElement.setAttribute("lang", lang);

  document.querySelectorAll(".lang-switch button").forEach(function (button) {
    button.classList.toggle("active", button.getAttribute("data-lang") === lang);
  });

  document.querySelectorAll("[data-i18n]").forEach(function (el) {
    var key = el.getAttribute("data-i18n");
    var entry = translations[key];
    if (entry && entry[lang] !== undefined) {
      el.textContent = entry[lang];
    }
  });

  document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
    var key = el.getAttribute("data-i18n-html");
    var entry = translations[key];
    if (entry && entry[lang] !== undefined) {
      el.innerHTML = entry[lang];
    }
  });

  var titleKey = document.body.getAttribute("data-i18n-title");
  if (titleKey && translations[titleKey]) {
    document.title = translations[titleKey][lang];
  }

  var descKey = document.body.getAttribute("data-i18n-desc");
  if (descKey && translations[descKey]) {
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", translations[descKey][lang]);
    }
  }
}
