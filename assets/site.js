/* Risk Management and PRA training site
   Small progressive enhancements. The page works without this file. */
(function () {
  "use strict";

  var root = document.documentElement;

  /* ---- Theme toggle (light / dark), remembers the choice ---- */
  var btn = document.getElementById("theme-toggle");

  function currentTheme() {
    var set = root.getAttribute("data-theme");
    if (set === "light" || set === "dark") return set;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function paintToggle() {
    if (!btn) return;
    var dark = currentTheme() === "dark";
    btn.setAttribute("aria-pressed", dark ? "true" : "false");
    var label = btn.querySelector(".tt-label");
    if (label) label.textContent = dark ? "Dark" : "Light";
  }

  if (btn) {
    btn.addEventListener("click", function () {
      var next = currentTheme() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (e) { /* storage can be blocked */ }
      paintToggle();
    });
    paintToggle();
    var mq = window.matchMedia("(prefers-color-scheme: dark)");
    var onSystem = function () {
      if (!root.getAttribute("data-theme")) paintToggle();
    };
    if (mq.addEventListener) mq.addEventListener("change", onSystem);
  }

  /* ---- Count of available documents, read from the rows themselves ---- */
  var rows = document.querySelectorAll(".register .row");
  var open = document.querySelectorAll(".register .row:not(.is-disabled)");
  var countEls = document.querySelectorAll("[data-count]");
  for (var i = 0; i < countEls.length; i++) {
    countEls[i].textContent = open.length + " of " + rows.length + " available";
  }

  /* ---- Data date marker on the programme bar (Asia/Jakarta, UTC+07:00) ---- */
  var program = document.querySelector(".program");
  var marker = document.querySelector(".datadate");
  if (program && marker) {
    var start = Date.parse(program.getAttribute("data-start") + "T00:00:00+07:00");
    var end = Date.parse(program.getAttribute("data-end") + "T00:00:00+07:00");
    var now = Date.now();
    if (!isNaN(start) && !isNaN(end) && now >= start && now < end) {
      var pct = ((now - start) / (end - start)) * 100;
      marker.style.left = pct.toFixed(2) + "%";
      var text = marker.querySelector(".datadate-label");
      if (text) {
        text.textContent = "Data date " + new Intl.DateTimeFormat("en-GB", {
          day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit",
          hour12: false, timeZone: "Asia/Jakarta"
        }).format(now).replace(",", "");
      }
      marker.hidden = false;
    }
  }
})();
