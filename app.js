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

  var lang = function () { return document.documentElement.lang === "en" ? "en" : "id"; };

  // Small confirmation message
  var toast = document.getElementById("toast"), toastTimer;
  function say(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove("show"); }, 2200);
  }
  function copy(text, done) {
    var fail = function () { say(lang() === "en" ? "Could not copy. Please copy it by hand." : "Gagal menyalin. Salin secara manual."); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { say(done); }, fail);
    } else { fail(); }
  }

  var addrBtn = document.getElementById("copy-addr");
  if (addrBtn) {
    addrBtn.addEventListener("click", function () {
      copy("Jalan Raya Jatiasih, Jatirasa, Jatiasih, Bekasi, Jawa Barat", lang() === "en" ? "Address copied" : "Alamat disalin");
    });
  }

  // WhatsApp message builder: nothing is sent or stored, it only builds a link
  var B = document.getElementById("builder");
  if (B) {
    var message = function () {
      var l = lang(), dm = [], pt = [];
      B.querySelectorAll("input[name=dmg]:checked").forEach(function (i) { dm.push(i.getAttribute("data-" + l)); });
      B.querySelectorAll("input[name=part]:checked").forEach(function (i) { pt.push(i.getAttribute("data-" + l)); });
      var car = B.querySelector("#car").value.replace(/\s+/g, " ").trim().slice(0, 40);
      var s = l === "en" ? "Hello Anugerah Perkasa, I would like a consultation for my car repair." : "Halo Anugerah Perkasa, saya ingin konsultasi perbaikan mobil.";
      if (dm.length) s += (l === "en" ? " Damage: " : " Kerusakan: ") + dm.join(", ") + ".";
      if (pt.length) s += (l === "en" ? " Part: " : " Bagian: ") + pt.join(", ") + ".";
      if (car) s += (l === "en" ? " Car: " : " Mobil: ") + car + ".";
      return s + (l === "en" ? " I will attach photos of the damage." : " Foto kerusakannya saya lampirkan.");
    };
    var render = function () {
      var m = message();
      B.querySelector("#preview").textContent = m;
      B.querySelector("#send").setAttribute("href", "https://wa.me/6287877344450?text=" + encodeURIComponent(m));
    };
    B.addEventListener("input", render);
    B.addEventListener("change", render);
    document.addEventListener("langchange", render);
    B.querySelector("#copy-msg").addEventListener("click", function () {
      copy(message(), lang() === "en" ? "Message copied" : "Pesan disalin");
    });
    render();
  }

  // Hero quick start: car model builds the WhatsApp link (nothing is sent or stored)
  var hc = document.getElementById("hero-car"), hs = document.getElementById("hero-send");
  if (hc && hs) {
    var heroRender = function () {
      var l = lang(), car = hc.value.replace(/\s+/g, " ").trim().slice(0, 40);
      var s = l === "en" ? "Hello Anugerah Perkasa, I would like a consultation for my car repair." : "Halo Anugerah Perkasa, saya ingin konsultasi perbaikan mobil.";
      if (car) s += (l === "en" ? " Car: " : " Mobil: ") + car + ".";
      s += l === "en" ? " I will attach photos of the damage." : " Foto kerusakannya saya lampirkan.";
      hs.setAttribute("href", "https://wa.me/6287877344450?text=" + encodeURIComponent(s));
    };
    hc.addEventListener("input", heroRender);
    document.addEventListener("langchange", heroRender);
    heroRender();
  }

  // Open or closed now, from the Google Maps hours (Mon-Sat 09:00-18:00, Asia/Jakarta)
  var stEl = document.getElementById("open-status");
  if (stEl) {
    var DAYS = { id: ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"], en: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"] };
    var openStatus = function () {
      var parts = {};
      try {
        new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Jakarta", weekday: "short", hour: "numeric", minute: "numeric", hour12: false })
          .formatToParts(new Date()).forEach(function (p) { parts[p.type] = p.value; });
      } catch (e) { stEl.hidden = true; return; }
      var d = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }[parts.weekday];
      var mins = (Number(parts.hour) % 24) * 60 + Number(parts.minute);
      var l = lang(), open = d >= 1 && d <= 6 && mins >= 540 && mins < 1080, text;
      if (open) {
        text = l === "en" ? "Open now · closes at 18:00" : "Buka sekarang · tutup pukul 18.00";
      } else if (d >= 1 && d <= 6 && mins < 540) {
        text = l === "en" ? "Closed now · opens today at 09:00" : "Tutup sekarang · buka hari ini pukul 09.00";
      } else {
        var nd = (d + 1) % 7;
        if (nd === 0) nd = 1;
        text = l === "en" ? "Closed now · opens " + DAYS.en[nd] + " at 09:00" : "Tutup sekarang · buka " + DAYS.id[nd] + " pukul 09.00";
      }
      stEl.textContent = text;
      stEl.className = "status" + (open ? "" : " closed");
      stEl.hidden = false;
    };
    openStatus();
    document.addEventListener("langchange", openStatus);
    setInterval(openStatus, 60000);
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
