// ==========================================================================
// Vikorjon A. Bakhriddinov — shared script (i18n, publications, events, form)
// ==========================================================================

var translations = {
  // Sarlavhadagi (yuqori chap) yozuv — universitet nomi
  headerBrand: {
    uz: "Toshkent Davlat Iqtisodiyot Universiteti",
    en: "Tashkent State University of Economics",
  },
  // Kichik ekranlarda ko'rsatiladigan qisqartma
  headerBrandShort: { uz: "TDIU", en: "TSUE" },
  // Footerdagi ism
  brand: { uz: "Viqorjon Bahriddinov", en: "Vikorjon A. Bakhriddinov" },

  "nav.bio": { uz: "Men haqimda", en: "Bio" },
  "nav.teaching": { uz: "Dars berish", en: "Teaching" },
  "nav.publications": { uz: "Ilmiy nashrlar", en: "Publications" },
  "nav.projects": { uz: "Ilmiy loyihalar", en: "Research Projects" },
  "nav.posts": { uz: "Munosabat", en: "Posts" },
  "nav.events": { uz: "Tadbirlar", en: "Events" },
  "nav.officeHours": { uz: "Qabul vaqtlari", en: "Office Hours" },

  // ---- Home ----
  "home.pageTitle": {
    uz: "Viqorjon Bahriddinov | Iqtisod fanlari bo'yicha PhD, dotsent",
    en: "Vikorjon A. Bakhriddinov | PhD in Economics, Associate Professor",
  },
  "home.pageDesc": {
    uz: "Viqorjon Bahriddinov — Toshkent davlat iqtisodiyot universiteti dotsenti, makroiqtisodiy siyosat va inflatsiyani targetlash bo'yicha tadqiqotchi.",
    en: "Vikorjon A. Bakhriddinov — Associate Professor at Tashkent State University of Economics, researching macroeconomic policy and inflation targeting.",
  },
  "hero.eyebrow": {
    uz: "Tadqiqotchi · O'qituvchi · Data analitik",
    en: "Researcher · Educator · Data Analyst",
  },
  "hero.name": { uz: "Viqorjon Bahriddinov", en: "Vikorjon A. Bakhriddinov" },
  "hero.subtitle": {
    uz: "Iqtisod fanlari bo'yicha PhD, dotsent",
    en: "PhD in Economics & Associate Professor",
  },
  "hero.areas": {
    uz: "Makroiqtisodiy siyosat, monetar va fiskal siyosat, inflatsiyani targetlash hamda tashqi xatarlarning milliy iqtisodiyotga ta'siri.",
    en: "Macroeconomic policy, monetary and fiscal policy, inflation targeting, and the impact of external risks on the national economy.",
  },
  "hero.ctaPubs": { uz: "Nashrlarim", en: "My Publications" },
  "hero.ctaContact": { uz: "Bog'lanish", en: "Get in Touch" },

  "bio.label": { uz: "Kasbiy faoliyat", en: "Professional Background" },
  "bio.heading": { uz: "Men haqimda", en: "About Me" },
  "bio.p1": {
    uz: "Men, Viqorjon Bahriddinov, makroiqtisodiy siyosat va makroiqtisodiy barqarorlik masalalari bo'yicha iqtisodchi, tadqiqotchi va oliy ta'lim o'qituvchisiman. Bakalavriat, magistratura va PhD bosqichlarini Toshkent davlat iqtisodiyot universitetida tamomlaganman.",
    en: "I am Vikorjon A. Bakhriddinov, an economist, researcher, and university lecturer specialising in macroeconomic policy and macroeconomic stability. I completed my bachelor's, master's, and PhD studies at Tashkent State University of Economics.",
  },
  "bio.p2": {
    uz: "Ilmiy qiziqishlarim fiskal va monetar siyosat, iqtisodiy o'sish, inflatsiya hamda tashqi va ichki xatarlarning milliy iqtisodiyotga ta'sirini baholash yo'nalishlarini qamrab oladi. Ayni paytda Toshkent davlat iqtisodiyot universitetida ilmiy-tadqiqot va pedagogik faoliyat olib boraman.",
    en: "My research interests cover fiscal and monetary policy, economic growth, inflation, and the assessment of external and domestic risks affecting the national economy. I currently conduct research and teach at Tashkent State University of Economics.",
  },

  "cred.heading": { uz: "Ma'lumotlar", en: "Credentials" },
  "cred.item1": {
    uz: "Iqtisod fanlari bo'yicha PhD — Toshkent davlat iqtisodiyot universiteti",
    en: "PhD in Economics — Tashkent State University of Economics",
  },
  "cred.item2": {
    uz: "Dotsent — Makroiqtisodiy siyosat va prognozlashtirish kafedrasi",
    en: "Associate Professor — Department of Macroeconomic Policy and Forecasting",
  },
  "cred.item3": {
    uz: "Tadqiqot: makroiqtisodiy siyosat va inflatsiyani targetlash",
    en: "Research: Macroeconomic Policy and Inflation Targeting",
  },
  "cred.contactLabel": { uz: "To'g'ridan-to'g'ri aloqa", en: "Direct Contact" },
  "cred.profilesLabel": { uz: "Ilmiy profillar", en: "Academic Profiles" },

  // ---- Teaching ----
  "teaching.pageTitle": {
    uz: "Dars berish | Viqorjon Bahriddinov",
    en: "Teaching | Vikorjon A. Bakhriddinov",
  },
  "teaching.pageDesc": {
    uz: "Viqorjon Bahriddinov o'qitadigan fanlar — Toshkent davlat iqtisodiyot universiteti.",
    en: "Courses taught by Vikorjon A. Bakhriddinov at Tashkent State University of Economics.",
  },
  "teaching.eyebrow": { uz: "Ta'lim va kurslar", en: "Instruction & Courses" },
  "teaching.title": { uz: "Dars berish", en: "Teaching" },
  "teaching.lead": {
    uz: "Quyida hozirda o'qitayotgan fanlarim keltirilgan. Kursga yozilish bo'yicha ma'lumotni universitetning ro'yxatga olish tizimidan olishingiz mumkin. Fan mazmuni yoki talablar haqida savollaringiz bo'lsa, bemalol murojaat qiling.",
    en: "Below is a summary of the courses I currently teach. For enrollment details, please refer to the university's registration system. If you have questions about course content or prerequisites, feel free to contact me.",
  },
  "teaching.org": {
    uz: "Toshkent davlat iqtisodiyot universiteti",
    en: "Tashkent State University of Economics",
  },
  "teaching.c1.title": { uz: "Institutsional iqtisodiyot", en: "Institutional Economics" },
  "teaching.c1.term": {
    uz: "Semestr: Kuzgi · Bakalavriat",
    en: "Term: Fall · Undergraduate",
  },
  "teaching.c1.desc": {
    uz: "Bakalavriat bosqichi talabalari uchun fan. Institutlarning iqtisodiy jarayonlarga ta'siri, transaksion xarajatlar, mulk huquqlari va institutsional o'zgarishlar nazariyasi o'rganiladi.",
    en: "A course for undergraduate students covering the impact of institutions on economic processes, transaction costs, property rights, and the theory of institutional change.",
  },
  "teaching.c2.title": { uz: "Makroiqtisodiyot", en: "Macroeconomics" },
  "teaching.c2.term": {
    uz: "Semestr: Kuzgi · Bakalavriat",
    en: "Term: Fall · Undergraduate",
  },
  "teaching.c2.desc": {
    uz: "Bakalavriat bosqichi uchun asosiy fan. Yalpi ichki mahsulot, inflatsiya, bandlik, monetar va fiskal siyosat hamda makroiqtisodiy muvozanat modellari qamrab olinadi.",
    en: "A core undergraduate course covering GDP, inflation, employment, monetary and fiscal policy, and models of macroeconomic equilibrium.",
  },
  "teaching.c3.title": {
    uz: "Makroiqtisodiyot-2 (Advanced Macroeconomics)",
    en: "Advanced Macroeconomics (Macroeconomics-2)",
  },
  "teaching.c3.term": {
    uz: "Semestr: Bahorgi · Magistratura",
    en: "Term: Spring · Graduate",
  },
  "teaching.c3.desc": {
    uz: "Magistratura bosqichi talabalari uchun chuqurlashtirilgan fan. Dinamik makroiqtisodiy modellar, iqtisodiy o'sish nazariyalari va makroiqtisodiy siyosatning miqdoriy tahlili o'rganiladi.",
    en: "An advanced course for master's students covering dynamic macroeconomic models, theories of economic growth, and the quantitative analysis of macroeconomic policy.",
  },

  // ---- Publications ----
  "publications.pageTitle": {
    uz: "Ilmiy nashrlar | Viqorjon Bahriddinov",
    en: "Publications | Vikorjon A. Bakhriddinov",
  },
  "publications.pageDesc": {
    uz: "Viqorjon Bahriddinovning jurnal maqolalari va boshqa ilmiy nashrlari.",
    en: "Vikorjon A. Bakhriddinov's journal articles and other academic publications.",
  },
  "publications.eyebrow": { uz: "Tadqiqot natijalari", en: "Research Output" },
  "publications.title": { uz: "Ilmiy nashrlar", en: "Publications" },
  "publications.desc": {
    uz: "Jurnal maqolalari va boshqa ilmiy nashrlarim, eng yangisidan boshlab. To'liq ro'yxat <a href=\"https://scholar.google.com/citations?user=NvuegasAAAAJ&hl=ru\">Google Scholar</a> va <a href=\"https://orcid.org/0000-0002-9169-5316\">ORCID</a> profillarimda.",
    en: "My journal articles and other publications, newest first. The full list is on my <a href=\"https://scholar.google.com/citations?user=NvuegasAAAAJ&hl=ru\">Google Scholar</a> and <a href=\"https://orcid.org/0000-0002-9169-5316\">ORCID</a> profiles.",
  },
  "publications.autoNote": {
    uz: "Ro'yxat ORCID profilimdagi yangi nashrlar bilan avtomatik to'ldirib boriladi.",
    en: "This list is automatically supplemented with new works from my ORCID profile.",
  },
  "publications.filter.all": { uz: "Barchasi", en: "All" },
  "publications.filter.journal": { uz: "Jurnal maqolasi", en: "Journal Article" },
  "publications.filter.chapter": { uz: "Kitob bo'limi", en: "Book Chapter" },
  "publications.filter.other": { uz: "Boshqa", en: "Other" },
  "publications.tag.journal": { uz: "Jurnal maqolasi", en: "Journal Article" },
  "publications.tag.chapter": { uz: "Kitob bo'limi", en: "Book Chapter" },
  "publications.tag.other": { uz: "Boshqa", en: "Other" },

  // ---- Research projects ----
  "projects.pageTitle": {
    uz: "Ilmiy loyihalar | Viqorjon Bahriddinov",
    en: "Research Projects | Vikorjon A. Bakhriddinov",
  },
  "projects.pageDesc": {
    uz: "Viqorjon Bahriddinov ishtirokidagi ilmiy loyihalar va grantlar.",
    en: "Research projects and grants involving Vikorjon A. Bakhriddinov.",
  },
  "projects.eyebrow": { uz: "Ilmiy faoliyat", en: "Research Activity" },
  "projects.title": { uz: "Ilmiy loyihalar", en: "Research Projects" },
  "projects.lead": {
    uz: "Ishtirok etgan amaliy va fundamental ilmiy loyihalarim hamda grantlarim.",
    en: "The applied and fundamental research projects and grants I have taken part in.",
  },
  "projects.empty": {
    uz: "Hozircha loyihalar qo'shilmagan.",
    en: "No projects have been added yet.",
  },

  // ---- Posts / Munosabat ----
  "posts.pageTitle": {
    uz: "Munosabat | Viqorjon Bahriddinov",
    en: "Posts | Vikorjon A. Bakhriddinov",
  },
  "posts.pageDesc": {
    uz: "Viqorjon Bahriddinovning ijtimoiy-iqtisodiy masalalar bo'yicha munosabati va sharhlari.",
    en: "Vikorjon A. Bakhriddinov's commentary on economic and social policy issues.",
  },
  "posts.eyebrow": { uz: "Sharh va munosabat", en: "Commentary" },
  "posts.title": { uz: "Munosabat", en: "Posts" },
  "posts.lead": {
    uz: "Iqtisodiy siyosat va dolzarb ijtimoiy-iqtisodiy masalalar bo'yicha shaxsiy munosabatim va sharhlarim.",
    en: "My personal commentary on economic policy and current socio-economic issues.",
  },
  "posts.empty": {
    uz: "Hozircha munosabat qo'shilmagan.",
    en: "No posts have been added yet.",
  },

  // ---- Events ----
  "events.pageTitle": {
    uz: "Tadbirlar | Viqorjon Bahriddinov",
    en: "Events | Vikorjon A. Bakhriddinov",
  },
  "events.pageDesc": {
    uz: "Viqorjon Bahriddinov ishtirokidagi tadbirlar va xalqaro hamkorlik.",
    en: "Events and international cooperation involving Vikorjon A. Bakhriddinov.",
  },
  "events.eyebrow": { uz: "Tadbirlar va hamkorlik", en: "Events & Collaboration" },
  "events.title": { uz: "Tadbirlar", en: "Events" },
  "events.lead": {
    uz: "Konferensiyalar, seminarlar, uchrashuvlar va xalqaro hamkorlik doirasidagi faoliyatim.",
    en: "Conferences, seminars, meetings, and international cooperation activities.",
  },
  "events.empty": {
    uz: "Hozircha tadbirlar qo'shilmagan.",
    en: "No events have been added yet.",
  },

  // ---- Office hours ----
  "oh.pageTitle": {
    uz: "Qabul vaqtlari | Viqorjon Bahriddinov",
    en: "Office Hours | Vikorjon A. Bakhriddinov",
  },
  "oh.pageDesc": {
    uz: "Viqorjon Bahriddinov bilan uchrashuv va maslahat uchun qabul vaqtlari.",
    en: "Office hours for consultations and appointments with Vikorjon A. Bakhriddinov.",
  },
  "oh.eyebrow": { uz: "Maslahat va uchrashuv", en: "Consultation & Availability" },
  "oh.title": { uz: "Qabul vaqtlari", en: "Office Hours" },
  "oh.lead": {
    uz: "Talabalar va hamkasblar uchun maslahat vaqtlari. Uchrashuvni quyidagi shakl orqali so'rashingiz yoki to'g'ridan-to'g'ri elektron pochta yozishingiz mumkin.",
    en: "Consultation hours for students and colleagues. You can request an appointment using the form below or simply email me directly.",
  },
  "oh.slotTitle": { uz: "Haftalik qabul vaqti", en: "Weekly Office Hours" },
  "oh.slotTime": {
    uz: "Seshanba va Payshanba, 14:00–16:00",
    en: "Tuesdays & Thursdays, 2:00–4:00 PM",
  },
  "oh.slotPlace": {
    uz: "Makroiqtisodiy siyosat va prognozlashtirish kafedrasi, Toshkent davlat iqtisodiyot universiteti.",
    en: "Department of Macroeconomic Policy and Forecasting, Tashkent State University of Economics.",
  },
  "oh.altTitle": { uz: "Onlayn uchrashuv", en: "Online Meeting" },
  "oh.altDesc": {
    uz: "Agar belgilangan vaqtlar sizga to'g'ri kelmasa, onlayn uchrashuvni ham kelishishimiz mumkin — shaklda buni izohda ko'rsating.",
    en: "If the scheduled times do not suit you, we can also arrange an online meeting — just mention it in the note field.",
  },
  "oh.emailLabel": { uz: "Elektron pochta", en: "Email" },
  "oh.formTitle": { uz: "Uchrashuv so'rovi", en: "Appointment Request" },
  "oh.formHint": {
    uz: "Shaklni to'ldiring — so'rov elektron pochta orqali menga yuboriladi.",
    en: "Fill out the form — the request will be sent to me by email.",
  },
  "oh.fieldDate": { uz: "Sana", en: "Date" },
  "oh.fieldTime": { uz: "Vaqt", en: "Time" },
  "oh.fieldName": { uz: "Ism-familiya", en: "Full name" },
  "oh.fieldCourse": { uz: "Fan / yo'nalish", en: "Course / topic" },
  "oh.fieldNote": { uz: "Izoh", en: "Note" },
  "oh.course1": { uz: "Institutsional iqtisodiyot", en: "Institutional Economics" },
  "oh.course2": { uz: "Makroiqtisodiyot", en: "Macroeconomics" },
  "oh.course3": { uz: "Makroiqtisodiyot-2", en: "Advanced Macroeconomics" },
  "oh.course4": { uz: "Ilmiy tadqiqot / boshqa", en: "Research / other" },
  "oh.submit": { uz: "So'rov yuborish", en: "Submit Request" },
  "oh.formNote": {
    uz: "Tugma bosilganda so'rov oldindan to'ldirilgan holda pochta dasturingizda ochiladi.",
    en: "Clicking the button opens the request pre-filled in your email client.",
  },
  "oh.formStatus": {
    uz: "Pochta dasturingiz ochilmoqda...",
    en: "Opening your email client...",
  },
  "oh.mailSubject": { uz: "Qabul vaqti uchun so'rov", en: "Office hours request" },
  "oh.mailDate": { uz: "Sana", en: "Date" },
  "oh.mailTime": { uz: "Vaqt", en: "Time" },
  "oh.mailName": { uz: "Ism-familiya", en: "Name" },
  "oh.mailCourse": { uz: "Fan", en: "Course" },
  "oh.mailNote": { uz: "Izoh", en: "Note" },
};

document.addEventListener("DOMContentLoaded", function () {
  initMobileNav();
  initPublications();
  initOfficeHoursForm();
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

      var added = [];
      fetched.forEach(function (p) {
        var norm = normalizeTitle(p.title);
        var seen = window.__pubs.some(function (existing) {
          var e = normalizeTitle(existing.title);
          return e.slice(0, 40) === norm.slice(0, 40);
        });
        if (!seen) {
          window.__pubs.push(p);
          added.push(p);
        }
      });

      if (added.length > 0) renderPublications();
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

  list.innerHTML = sorted
    .map(function (p) {
      var tagKey = "publications.tag." + p.type;
      var tagLabel = translations[tagKey] ? translations[tagKey][lang] : p.type;

      var linksHtml = "";
      if (p.links && p.links.length > 0) {
        linksHtml =
          '<div class="pub-links">' +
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
        '<div class="publication-item" data-type="' +
        escapeHtml(p.type) +
        '">' +
        '<div class="pub-meta">' +
        '<span class="pub-type">' +
        escapeHtml(tagLabel) +
        "</span>" +
        (p.year ? '<span class="pub-year">' + p.year + "</span>" : "") +
        (p.auto ? '<span class="pub-badge">ORCID</span>' : "") +
        "</div>" +
        "<h3>" +
        escapeHtml(p.title) +
        "</h3>" +
        (p.authors ? '<p class="pub-authors">' + escapeHtml(p.authors) + "</p>" : "") +
        (p.venue ? '<p class="pub-venue">' + escapeHtml(p.venue) + "</p>" : "") +
        (p.desc ? "<p>" + escapeHtml(p.desc[lang] || p.desc.uz) + "</p>" : "") +
        linksHtml +
        "</div>"
      );
    })
    .join("");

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

// ==========================================================================
// Entry lists — events (events-data.js) and projects (projects-data.js)
// ==========================================================================

function renderEvents() {
  renderEntryList(
    "events-list",
    typeof siteEvents !== "undefined" ? siteEvents : [],
    "events.empty"
  );
}

function renderProjects() {
  renderEntryList(
    "projects-list",
    typeof siteProjects !== "undefined" ? siteProjects : [],
    "projects.empty"
  );
}

function renderPosts() {
  var list = document.getElementById("posts-list");
  if (!list) return;

  var lang = window.__currentLang || "uz";
  var posts = typeof sitePosts !== "undefined" ? sitePosts : [];

  if (posts.length === 0) {
    list.innerHTML =
      '<p class="form-note">' + translations["posts.empty"][lang] + "</p>";
    return;
  }

  list.innerHTML = posts
    .map(function (p) {
      var paras = (p.body && (p.body[lang] || p.body.uz)) || [];
      var bodyHtml = paras
        .map(function (t) {
          return "<p>" + escapeHtml(t) + "</p>";
        })
        .join("");

      var sourceHtml = "";
      if (p.source && p.source.url) {
        var label =
          typeof p.source.label === "string"
            ? p.source.label
            : p.source.label[lang] || p.source.label.uz;
        sourceHtml =
          '<div class="pub-links"><a href="' +
          escapeHtml(p.source.url) +
          '" target="_blank" rel="noopener">' +
          escapeHtml(label) +
          "</a></div>";
      }

      return (
        '<article class="post">' +
        (p.date ? '<p class="post-date">' + escapeHtml(pick(p.date, lang)) + "</p>" : "") +
        "<h2>" +
        escapeHtml(pick(p.title, lang)) +
        "</h2>" +
        '<div class="post-body">' +
        bodyHtml +
        "</div>" +
        sourceHtml +
        "</article>"
      );
    })
    .join("");
}

function renderEntryList(containerId, items, emptyKey) {
  var list = document.getElementById(containerId);
  if (!list) return;

  var lang = window.__currentLang || "uz";

  if (items.length === 0) {
    list.innerHTML =
      '<p class="form-note">' + translations[emptyKey][lang] + "</p>";
    return;
  }

  list.innerHTML = items
    .map(function (e) {
      var linkHtml = "";
      if (e.link && e.link.url) {
        var label =
          typeof e.link.label === "string"
            ? e.link.label
            : e.link.label[lang] || e.link.label.uz;
        linkHtml =
          '<div class="pub-links"><a href="' +
          escapeHtml(e.link.url) +
          '" target="_blank" rel="noopener">' +
          escapeHtml(label) +
          "</a></div>";
      }

      return (
        '<article class="entry">' +
        (e.org ? '<p class="entry-org">' + escapeHtml(pick(e.org, lang)) + "</p>" : "") +
        "<h3>" +
        escapeHtml(pick(e.title, lang)) +
        "</h3>" +
        (e.date ? '<p class="entry-term">' + escapeHtml(pick(e.date, lang)) + "</p>" : "") +
        (e.desc ? "<p>" + escapeHtml(pick(e.desc, lang)) + "</p>" : "") +
        linkHtml +
        "</article>"
      );
    })
    .join("");
}

function pick(value, lang) {
  if (typeof value === "string") return value;
  return value[lang] || value.uz || "";
}

// ==========================================================================
// Office hours request form → mailto
// ==========================================================================

function initOfficeHoursForm() {
  var form = document.querySelector(".oh-form");
  if (!form) return;

  var status = form.querySelector(".form-status");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    var lang = window.__currentLang || "uz";
    var t = function (key) {
      return translations[key][lang];
    };

    var recipient = form.getAttribute("data-recipient") || "";
    var date = form.querySelector("#oh-date").value;
    var time = form.querySelector("#oh-time").value;
    var name = form.querySelector("#oh-name").value.trim();
    var course = form.querySelector("#oh-course").value;
    var note = form.querySelector("#oh-note").value.trim();

    var body =
      t("oh.mailName") + ": " + name + "\n" +
      t("oh.mailDate") + ": " + date + "\n" +
      t("oh.mailTime") + ": " + time + "\n" +
      t("oh.mailCourse") + ": " + course +
      (note ? "\n" + t("oh.mailNote") + ": " + note : "");

    window.location.href =
      "mailto:" +
      recipient +
      "?subject=" +
      encodeURIComponent(t("oh.mailSubject")) +
      "&body=" +
      encodeURIComponent(body);

    if (status) {
      status.textContent = t("oh.formStatus");
      status.classList.add("visible");
    }
  });
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}

// Footer: keep the copyright year current
function setFooterYear() {
  var yearEl = document.querySelector("[data-year]");
  if (!yearEl) return;
  yearEl.textContent = new Date().getFullYear();
}

// ==========================================================================
// Bilingual UZ/EN support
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
    if (metaDesc) metaDesc.setAttribute("content", translations[descKey][lang]);
  }

  if (document.getElementById("publications-list")) renderPublications();
  if (document.getElementById("events-list")) renderEvents();
  if (document.getElementById("projects-list")) renderProjects();
  if (document.getElementById("posts-list")) renderPosts();
}
