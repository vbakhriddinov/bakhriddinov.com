// ==========================================================================
// Academic personal website — shared script
// ==========================================================================

document.addEventListener("DOMContentLoaded", function () {
  initMobileNav();
  highlightActiveNavLink();
  initPublicationFilters();
  initContactForm();
  setFooterYear();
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
      status.textContent = "Elektron pochta dasturingiz ochilmoqda...";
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
