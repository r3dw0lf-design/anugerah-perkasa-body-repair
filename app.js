(function () {
  "use strict";

  // Menu: sliding highlight on desktop, toggle on mobile
  var nav = document.getElementById("menu");
  var btn = document.querySelector(".menu-btn");
  if (nav) {
    var move = function (a) {
      nav.style.setProperty("--x", a.offsetLeft + "px");
      nav.style.setProperty("--w", a.offsetWidth + "px");
      nav.classList.add("on");
    };
    nav.querySelectorAll(".menu a").forEach(function (a) {
      a.addEventListener("mouseenter", function () { move(a); });
      a.addEventListener("focus", function () { move(a); });
      a.addEventListener("click", function () {
        nav.classList.remove("open");
        if (btn) btn.setAttribute("aria-expanded", "false");
      });
    });
    nav.addEventListener("mouseleave", function () { nav.classList.remove("on"); });
    nav.addEventListener("focusout", function (e) {
      if (!nav.contains(e.relatedTarget)) nav.classList.remove("on");
    });
  }
  if (btn && nav) {
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(open));
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) {
        nav.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
        btn.focus();
      }
    });
  }

  // Highlight today's row in the opening hours (Asia/Jakarta)
  var rows = document.querySelectorAll("#hours tr[data-d]");
  if (rows.length) {
    var day;
    try {
      var name = new Intl.DateTimeFormat("en-US", { weekday: "short", timeZone: "Asia/Jakarta" }).format(new Date());
      day = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }[name];
    } catch (e) {
      day = new Date().getDay();
    }
    rows.forEach(function (r) {
      if (Number(r.dataset.d) === day) r.classList.add("today");
    });
  }

  // Map loads only on click, so no Google request happens before that
  var mapBtn = document.getElementById("load-map");
  if (mapBtn) {
    mapBtn.addEventListener("click", function () {
      var box = document.getElementById("map");
      var f = document.createElement("iframe");
      f.title = document.documentElement.lang === "en" ? "Map of the Anugerah Perkasa Body Repair location" : "Peta lokasi Anugerah Perkasa Body Repair";
      f.loading = "lazy";
      f.referrerPolicy = "no-referrer-when-downgrade";
      f.src = "https://www.google.com/maps?q=Anugerah+Perkasa+Body+Repair+Jatiasih+Bekasi&hl=id&output=embed";
      box.textContent = "";
      box.appendChild(f);
    });
  }

  // One dealt moment: the highlight sweeps in when the statement comes on screen
  var st = document.querySelector(".statement");
  if (st) {
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (e.isIntersecting) { st.classList.add("in"); io.disconnect(); }
        });
      }, { threshold: 0.4 });
      io.observe(st);
    } else {
      st.classList.add("in");
    }
  }
})();
