/**
 * Muhammad Haseeb - CV
 *
 * Site-specific behaviour only. Nav, scroll-spy, scroll-top, AOS, typed.js and
 * the stat counters are all main.js/template concerns.
 *
 * Loaded BEFORE main.js on purpose: main.js constructs PureCounter as it runs,
 * and PureCounter reads data-purecounter-end at that moment. Rewriting the
 * attribute here means the counters animate to a value computed today.
 */
(function () {
  "use strict";

  /* ---------- Footer year ---------- */
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- Evergreen durations ----------
     Anything stated as "N years" carries data-years-since="YYYY-MM" and is
     recomputed on load, so tenure and experience counts never go stale. The
     markup holds the value that was correct when written, which stands in if
     this script never runs. */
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

    // Hero stats are also PureCounter targets; keep the animation's end value
    // in step with the computed figure.
    if (el.hasAttribute("data-purecounter-end")) {
      el.setAttribute("data-purecounter-end", String(years));
    }
  });

  /* ---------- AOS failure fallback ----------
     Every section carries data-aos, and AOS holds those elements at opacity 0
     until it reveals them. If AOS is blocked, fails, or never initialises, the
     entire CV renders blank -- so if anything is still uninitialised shortly
     after load, drop the attribute and show the content unanimated.
     (Scripting-off is covered by the <noscript> block in the document head.) */
  window.addEventListener("load", function () {
    setTimeout(function () {
      var stuck = document.querySelectorAll("[data-aos]:not(.aos-init)");
      if (!stuck.length) return;
      stuck.forEach(function (el) {
        el.removeAttribute("data-aos");
      });
    }, 1500);
  });
})();
