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
  "nav.post": { uz: "Munosabat", en: "Post" },

  "footer.location": { uz: " Toshkent davlat iqtisodiyot universiteti, Toshkent, O'zbekiston", en: "Tashkent State University of Economics, Tashkent, Uzbekistan" },

  // ---- Home page ----
  "home.pageTitle": {
    uz: "Vikorjon Bakhriddinov | Iqtisod fanlari bo'yicha PhD, dotsent",
    en: "Vikorjon Bakhriddinov | PhD in Economics, Associate Professor",
  },
  "home.pageDesc": {
    uz: "Bahriddinov Viqorjon — Toshkent davlat iqtisodiyot universiteti dotsenti, makroiqtisodiy siyosat va inflatsiyani targetlash bo'yicha tadqiqotchi.",
    en: "Vikorjon Bakhriddinov — Associate Professor at Tashkent State University of Economics, researching macroeconomic policy and inflation targeting.",
  },
  "home.hero.tagline": {
    uz: "Makroiqtisodiy siyosat &middot; Inflatsiyani targetlash &middot; Monetar va fiskal siyosat &middot; Institutlar",
    en: "Macroeconomic Policy &middot; Inflation Targeting &middot; Monetary &amp; Fiscal Policy &middot; Institutions",
  },
  "home.hero.name": {
    uz: "Bahriddinov Viqorjon",
    en: "Vikorjon Bakhriddinov",
  },
  "home.hero.title": {
    uz: "Iqtisod fanlari bo'yicha PhD, dotsent",
    en: "PhD in Economics, Associate Professor",
  },
  "home.hero.institution": {
    uz: "Toshkent davlat iqtisodiyot universiteti, Makroiqtisodiy siyosat va prognozlashtirish kafedrasi",
    en: "Department of Macroeconomic Policy and Forecasting, Tashkent State University of Economics",
  },
  "home.hero.bio": {
    uz: "Men, Bahriddinov Viqorjon, makroiqtisodiy siyosat va makroiqtisodiy barqarorlik masalalari bo‘yicha iqtisodchi, tadqiqotchi va oliy ta’lim o‘qituvchisiman. Ilmiy qiziqishlarim fiskal va monetar siyosat, iqtisodiy o‘sish, inflyatsiya hamda tashqi va ichki xatarlarning milliy iqtisodiyotga ta’sirini baholash yo‘nalishlarini qamrab oladi. Bakalavriat, magistratura va PhD bosqichlarini Toshkent davlat iqtisodiyot universitetida tamomlaganman. Ayni paytda shu universitetda ilmiy-tadqiqot va pedagogik faoliyat olib boraman.",
    en: "I am Vikorjon Bakhriddinov, an economist, researcher, and university lecturer specialising in macroeconomic policy and macroeconomic stability. My research interests cover fiscal and monetary policy, economic growth, inflation, and the assessment of external and domestic risks affecting the national economy. I completed my bachelor’s, master’s, and PhD studies at Tashkent State University of Economics, where I currently conduct research and teach.",
  },
  "home.hero.viewPublications": { uz: "Nashrlarni ko'rish", en: "View Publications" },
  "home.hero.getInTouch": { uz: "Bog'lanish", en: "Get in Touch" },

  "home.interests.eyebrow": { uz: "Tadqiqot yo'nalishi", en: "Research Focus" },
  "home.interests.title": { uz: "Asosiy ilmiy yo'nalishlar", en: "Main Research Interests" },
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
  "home.pubs.title": { uz: "So'nggi nashrlar", en: "Latest Publications" },
  "home.pubs.viewAll": { uz: "Barcha nashrlarni ko'rish", en: "View All Publications" },

  "home.grants.eyebrow": { uz: "Grantlar", en: "Grants" },
  "home.grants.title": { uz: "Ilmiy loyihalar", en: "Research Projects" },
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
    uz: "Men haqimda | Vikorjon Bakhriddinov",
    en: "About Me | Vikorjon Bakhriddinov",
  },
  "about.pageDesc": {
    uz: "Bahriddinov Viqorjon haqida — tarjimai hol va ish faoliyati.",
    en: "About Vikorjon Bakhriddinov — biography and professional experience.",
  },
  "about.eyebrow": { uz: "Men haqimda", en: "About Me" },
  "about.title": { uz: "Tarjimai hol", en: "Biography" },
  "about.bio1": {
    uz: "Men, Bahriddinov Viqorjon Akbar o'g'li, O'zbekiston Respublikasi, Samarqand viloyatida tug'ilganman. Bakalavriat va magistratura ta'limimni, shuningdek iqtisod fanlari bo'yicha falsafa doktori (PhD) ilmiy darajasini Toshkent davlat iqtisodiyot universitetida olganman.",
    en: "I, Vikorjon A. Bakhriddinov, was born in the Samarkand region, Uzbekistan. I completed my bachelor's and master's studies, as well as my PhD in Economics, at Tashkent State University of Economics.",
  },
  "about.item1.desc": {
    uz: "Bakalavriat va magistratura bosqichlarida makroiqtisodiyot yo'nalishidagi fanlarni o'qitaman va makroiqtisodiy siyosat bo'yicha tadqiqotlar olib boraman.",
    en: "I teach macroeconomics courses at the bachelor's and master's levels and conduct research on macroeconomic policy.",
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
    uz: "Jurnal maqolalari va boshqa ilmiy nashrlarimning ro'yxati, eng yangisidan boshlab. To'liq ro'yxatni <a href=\"https://scholar.google.com/citations?user=NvuegasAAAAJ&hl=ru\">Google Scholar</a> va <a href=\"https://orcid.org/0000-0002-9169-5316\">ORCID</a> profillarimda ko'rishingiz mumkin.",
    en: "A list of my journal articles and other publications, newest first. You can find the full list on my <a href=\"https://scholar.google.com/citations?user=NvuegasAAAAJ&hl=ru\">Google Scholar</a> and <a href=\"https://orcid.org/0000-0002-9169-5316\">ORCID</a> profiles.",
  },
  "publications.autoNote": {
    uz: "Bu ro'yxat ORCID profilimdagi yangi nashrlar bilan avtomatik ravishda to'ldirib boriladi.",
    en: "This list is automatically supplemented with new publications from my ORCID profile.",
  },
  "publications.filter.all": { uz: "Barchasi", en: "All" },
  "publications.filter.journal": { uz: "Jurnal maqolasi", en: "Journal Article" },
  "publications.filter.chapter": { uz: "Kitob bo'limi", en: "Book Chapter" },
  "publications.filter.other": { uz: "Boshqa", en: "Other" },
  "publications.tag.journal": { uz: "Jurnal maqolasi", en: "Journal Article" },
  "publications.tag.chapter": { uz: "Kitob bo'limi", en: "Book Chapter" },
  "publications.tag.other": { uz: "Boshqa", en: "Other" },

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
  initThemeToggle();
  initPublications();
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

// ==========================================================================
// Day/night theme toggle (light is the default)
// ==========================================================================

var SUN_ICON =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>';
var MOON_ICON =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z"/></svg>';

function initThemeToggle() {
  var button = document.querySelector(".theme-toggle");
  if (!button) return;

  updateThemeIcon(button);

  button.addEventListener("click", function () {
    var isDark = document.documentElement.getAttribute("data-theme") === "dark";
    if (isDark) {
      document.documentElement.removeAttribute("data-theme");
      window.localStorage.setItem("site-theme", "light");
    } else {
      document.documentElement.setAttribute("data-theme", "dark");
      window.localStorage.setItem("site-theme", "dark");
    }
    updateThemeIcon(button);
  });
}

function updateThemeIcon(button) {
  var isDark = document.documentElement.getAttribute("data-theme") === "dark";
  button.innerHTML = isDark ? SUN_ICON : MOON_ICON;
}

// ==========================================================================
// Publications: manual list (publications-data.js) + ORCID auto-fetch
// ==========================================================================

var ORCID_ID = "0000-0002-9169-5316";
var currentPublicationFilter = "all";

function initPublications() {
  var list = document.getElementById("publications-list");
  if (!list) return;

  window.__pubs = (typeof manualPublications !== "undefined" ? manualPublications : []).map(
    function (p) {
      p.auto = false;
      return p;
    }
  );

  renderPublications();

  var buttons = document.querySelectorAll(".filter-bar .filter-btn");
  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      buttons.forEach(function (b) {
        b.classList.remove("active");
      });
      button.classList.add("active");
      currentPublicationFilter = button.getAttribute("data-filter");
      applyPublicationFilter();
    });
  });

  fetchOrcidWorks();
}

function fetchOrcidWorks() {
  if (typeof fetch !== "function") return;

  fetch("https://pub.orcid.org/v3.0/" + ORCID_ID + "/works", {
    headers: { Accept: "application/json" },
  })
    .then(function (response) {
      if (!response.ok) throw new Error("ORCID response " + response.status);
      return response.json();
    })
    .then(function (data) {
      var groups = data.group || [];
      var fetched = [];

      groups.forEach(function (group) {
        var summary = group["work-summary"] && group["work-summary"][0];
        if (!summary) return;

        var title =
          summary.title && summary.title.title ? summary.title.title.value : "";
        if (!title) return;

        var year = null;
        if (summary["publication-date"] && summary["publication-date"].year) {
          year = parseInt(summary["publication-date"].year.value, 10) || null;
        }

        var venue = summary["journal-title"] ? summary["journal-title"].value : "";

        var links = [];
        var ids =
          (group["external-ids"] && group["external-ids"]["external-id"]) || [];
        ids.forEach(function (id) {
          if (id["external-id-type"] === "doi" && id["external-id-value"]) {
            links.push({
              label: "DOI",
              url: "https://doi.org/" + id["external-id-value"],
            });
          }
        });

        fetched.push({
          title: title,
          authors: "",
          venue: venue,
          year: year,
          type: mapOrcidType(summary.type),
          links: links,
          auto: true,
        });
      });

      var existing = window.__pubs.map(function (p) {
        return normalizeTitle(p.title);
      });

      var added = fetched.filter(function (p) {
        var norm = normalizeTitle(p.title);
        return !existing.some(function (e) {
          return e.slice(0, 40) === norm.slice(0, 40);
        });
      });

      if (added.length > 0) {
        window.__pubs = window.__pubs.concat(added);
        renderPublications();
      }
    })
    .catch(function () {
      // Offline yoki ORCID mavjud emas — qo'lda kiritilgan ro'yxat ko'rsatilaveradi.
    });
}

function mapOrcidType(type) {
  if (type === "journal-article") return "journal";
  if (type === "book-chapter" || type === "book") return "chapter";
  return "other";
}

function normalizeTitle(title) {
  return String(title)
    .toLowerCase()
    .replace(/[^a-z0-9а-яё]+/gi, "");
}

function renderPublications() {
  var list = document.getElementById("publications-list");
  if (!list || !window.__pubs) return;

  var lang = window.__currentLang || "uz";

  var sorted = window.__pubs.slice().sort(function (a, b) {
    var ay = a.year || 0;
    var by = b.year || 0;
    if (by !== ay) return by - ay;
    return (a.auto ? 1 : 0) - (b.auto ? 1 : 0);
  });

  var html = sorted
    .map(function (p) {
      var tagKey = "publications.tag." + p.type;
      var tagLabel = translations[tagKey] ? translations[tagKey][lang] : p.type;

      var linksHtml = "";
      if (p.links && p.links.length > 0) {
        linksHtml =
          '<div class="card-links">' +
          p.links
            .map(function (link) {
              var label =
                typeof link.label === "string"
                  ? link.label
                  : link.label[lang] || link.label.uz;
              return (
                '<a href="' +
                escapeHtml(link.url) +
                '" target="_blank" rel="noopener">' +
                escapeHtml(label) +
                "</a>"
              );
            })
            .join("") +
          "</div>";
      }

      return (
        '<div class="card publication-item" data-type="' +
        escapeHtml(p.type) +
        '">' +
        '<div class="publication-meta">' +
        '<span class="tag">' +
        escapeHtml(tagLabel) +
        "</span>" +
        (p.year ? '<span class="publication-year">' + p.year + "</span>" : "") +
        (p.auto ? '<span class="tag tag-auto">ORCID</span>' : "") +
        "</div>" +
        "<h3>" +
        escapeHtml(p.title) +
        "</h3>" +
        (p.authors
          ? '<p class="publication-authors">' + escapeHtml(p.authors) + "</p>"
          : "") +
        (p.venue
          ? '<p class="publication-venue">' + escapeHtml(p.venue) + "</p>"
          : "") +
        (p.desc ? "<p>" + escapeHtml(p.desc[lang] || p.desc.uz) + "</p>" : "") +
        linksHtml +
        "</div>"
      );
    })
    .join("");

  list.innerHTML = html;
  applyPublicationFilter();
}

function applyPublicationFilter() {
  document.querySelectorAll(".publication-item").forEach(function (item) {
    var matches =
      currentPublicationFilter === "all" ||
      item.getAttribute("data-type") === currentPublicationFilter;
    item.style.display = matches ? "" : "none";
  });
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}

// ==========================================================================
// Contact form: build a mailto: link from the form fields
// ==========================================================================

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
      var lang = window.__currentLang || "uz";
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

// ==========================================================================
// Bilingual UZ/EN support: swap text via data-i18n attributes
// ==========================================================================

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

  // Nashrlar ro'yxati dinamik render qilinadi — til o'zgarganda qayta chiziladi.
  if (document.getElementById("publications-list")) {
    renderPublications();
  }
}
