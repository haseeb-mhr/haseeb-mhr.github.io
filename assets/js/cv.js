/**
 * Muhammad Haseeb - CV / Portfolio
 * Theme toggle, back-to-top, nav auto-collapse, footer year.
 */
(function () {
  "use strict";

  /* ---------- Colour theme (persisted, falls back to OS preference) ---------- */
  var root = document.documentElement;
  var toggle = document.getElementById("themeToggle");
  var icon = document.getElementById("themeIcon");

  function applyTheme(theme) {
    root.setAttribute("data-bs-theme", theme);
    if (icon) {
      icon.className = theme === "dark" ? "bi bi-sun" : "bi bi-moon-stars";
    }
  }

  var stored = null;
  try {
    stored = localStorage.getItem("cv-theme");
  } catch (e) {
    /* storage unavailable (private mode) - fall through to OS preference */
  }

  var prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(stored || (prefersDark ? "dark" : "light"));

  if (toggle) {
    toggle.addEventListener("click", function () {
      var next = root.getAttribute("data-bs-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      try {
        localStorage.setItem("cv-theme", next);
      } catch (e) {
        /* ignore */
      }
    });
  }

  /* ---------- Back to top ---------- */
  var backToTop = document.getElementById("backToTop");

  function toggleBackToTop() {
    if (!backToTop) return;
    backToTop.classList.toggle("show", window.scrollY > 400);
  }

  window.addEventListener("scroll", toggleBackToTop);
  toggleBackToTop();

  if (backToTop) {
    backToTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---------- Collapse the mobile nav after picking a link ---------- */
  var navLinks = document.getElementById("navLinks");
  document.querySelectorAll("#navMain .nav-link").forEach(function (link) {
    link.addEventListener("click", function () {
      if (navLinks && navLinks.classList.contains("show")) {
        bootstrap.Collapse.getOrCreateInstance(navLinks).hide();
      }
    });
  });

  /* ---------- Footer year ---------- */
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- Evergreen durations ----------
     Anything stated as "N years" carries data-years-since="YYYY-MM" and is recomputed
     on load, so tenure and experience counts never go stale. The markup holds the
     value that was correct when written, which stands in if this script never runs. */
  function completedYearsSince(yearMonth) {
    var parts = yearMonth.split("-");
    var now = new Date();
    var months =
      (now.getFullYear() - parseInt(parts[0], 10)) * 12 +
      (now.getMonth() - (parseInt(parts[1], 10) - 1));
    return Math.max(0, Math.floor(months / 12));
  }

  document.querySelectorAll("[data-years-since]").forEach(function (el) {
    var years = completedYearsSince(el.getAttribute("data-years-since"));
    switch (el.getAttribute("data-format")) {
      case "plus":
        el.textContent = years + "+";
        break;
      case "years-plus":
        el.textContent = years + (years === 1 ? " year+" : " years+");
        break;
      default:
        el.textContent = String(years);
    }
  });
})();
