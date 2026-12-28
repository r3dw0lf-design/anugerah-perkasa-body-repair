(function () {
  "use strict";

  // English strings keyed by the exact Indonesian text on the page.
  // Customer review quotes are left in their original Indonesian on purpose.
  var EN = {
    "Ini masih draf": "This is still a draft",
    "Situs ini belum lengkap. Untuk menyelesaikannya, kami perlu hal-hal berikut dari Anda:": "This website is not finished yet. To complete it, we need the following from you:",
    "Mari kita diskusikan dulu sebelum dibuat final.": "Let’s discuss it together before it is made final.",
    "Foto asli bengkel": "Real photos of the shop",
    "Kisaran harga": "Price ranges",
    "Ketentuan garansi:": "Warranty terms:",
    "Detail layanan:": "Service details:",
    "Konfirmasi data:": "Confirm the facts:",
    "Persetujuan teks:": "Approve the wording:",
    "Logo dan nama domain": "Logo and domain name",
    "dan hasil pengerjaan (sebelum dan sesudah), pengganti foto ilustrasi.": "and finished work (before and after), to replace the stand-in photos.",
    "untuk perbaikan body, cat ulang, dan cat oven, jika ingin ditampilkan.": "for body repair, repaint and oven paint, if you want them shown.",
    "berapa lama dan apa yang ditanggung.": "how long and what is covered.",
    "jenis pekerjaan dan perkiraan lama pengerjaan.": "types of work and typical turnaround.",
    "alamat lengkap, nomor WhatsApp, jam buka, dan hari libur.": "full address, WhatsApp number, opening hours and holidays.",
    "janji layanan dan kutipan ulasan yang ditampilkan.": "the promises and review quotes shown.",
    ", jika ada.": ", if you have them.",
    "Lewati ke isi": "Skip to content",
    "Anugerah Perkasa Body Repair, ke atas": "Anugerah Perkasa Body Repair, back to top",
    "Utama": "Main",
    "Layanan": "Services",
    "Ulasan": "Reviews",
    "Alur": "Process",
    "Lokasi": "Location",
    "Bengkel body repair dan cat mobil di Jatiasih, Bekasi": "Auto body repair and paint shop in Jatiasih, Bekasi",
    "Mobil penyok, lecet, atau catnya sudah kusam? Kirim foto kerusakannya lewat WhatsApp. Konsultasi gratis, harga disampaikan tanpa biaya tersembunyi.": "Dented, scratched, or faded paint? Send photos of the damage on WhatsApp. Free consultation, and prices are given with no hidden fees.",
    "Kirim foto ke WhatsApp": "Send photos on WhatsApp",
    "Lihat rute": "Get directions",
    "4,6": "4.6",
    "dari 215 ulasan Google Maps": "from 215 Google Maps reviews",
    "Senin–Sabtu": "Mon–Sat",
    "buka 09.00–18.00": "open 09:00–18:00",
    "Layanan bengkel": "Workshop services",
    "Tiga pekerjaan utama. Untuk semuanya, mulai dari foto kerusakan lewat WhatsApp.": "Three main jobs. For all of them, start by sending photos of the damage on WhatsApp.",
    "Perbaikan body": "Body repair",
    "Penyok, lecet, sampai bagian yang ringsek karena benturan. Kirim foto kerusakannya, lalu kami kabari apa yang perlu dikerjakan.": "Dents, scratches, and parts crushed in a collision. Send photos of the damage and we will tell you what needs to be done.",
    "Konsultasi perbaikan body": "Ask about body repair",
    "Cat ulang": "Repainting",
    "Body yang kusam atau tergores dicat ulang. Kami mengejar warna yang presisi dengan warna asli mobil Anda.": "Dull or scratched bodywork is repainted. We aim for a color that closely matches your car’s original paint.",
    "Konsultasi cat ulang": "Ask about repainting",
    "Cat oven": "Oven painting",
    "Pengecatan dengan oven. Tanyakan lewat WhatsApp panel mana yang perlu dicat dan berapa lama pengerjaannya.": "Painting done with an oven. Ask on WhatsApp which panels need painting and how long the job takes.",
    "Tanya cat oven": "Ask about oven painting",
    "Pengerjaan": "Work that is",
    "rapi": "neat",
    "presisi": "precise",
    ", dan": ", and",
    "bergaransi": "guaranteed",
    "Jika hasilnya kurang rapi, kami terbuka untuk memperbaikinya. Tanyakan ketentuan garansi saat konsultasi.": "If the result is not neat enough, we are open to fixing it. Ask about the warranty terms during your consultation.",
    "Janji kami ke pemilik mobil": "Our promise to car owners",
    "Teknisi berpengalaman": "Experienced technicians",
    "Cat berkualitas dan warna presisi": "Quality paint and precise color matching",
    "Pengerjaan cepat dan detail": "Fast, detailed work",
    "Harga transparan tanpa biaya tersembunyi": "Transparent pricing with no hidden fees",
    "Ini janji yang kami tulis sendiri. Penilaian pelanggan ada di bagian berikutnya.": "These are promises we wrote ourselves. Customer ratings are in the next section.",
    "Kata pelanggan di Google Maps": "What customers say on Google Maps",
    "dari 215 ulasan": "from 215 reviews",
    "Ulasan Google Maps": "Google Maps review (original in Indonesian)",
    "Baca semua ulasan di Google Maps": "Read all reviews on Google Maps",
    "Dari foto sampai mobil selesai": "From photos to a finished car",
    "Empat langkah. Konsultasi pertama gratis.": "Four steps. The first consultation is free.",
    "Kirim foto": "Send photos",
    "Foto bagian yang rusak lewat WhatsApp.": "Photograph the damaged area and send it on WhatsApp.",
    "Konsultasi": "Consultation",
    "Kami jelaskan perbaikan yang diperlukan dan harganya.": "We explain the repair needed and the price.",
    "Antar mobil": "Bring your car",
    "Datang ke bengkel di Jatiasih, Senin sampai Sabtu.": "Come to the workshop in Jatiasih, Monday to Saturday.",
    "Ambil mobil": "Pick up your car",
    "Setelah pengerjaan selesai, kami kabari lewat WhatsApp.": "When the work is done, we let you know on WhatsApp.",
    "Pertanyaan umum": "Common questions",
    "Foto apa yang perlu saya kirim?": "Which photos should I send?",
    "Foto bagian yang rusak dari dekat, lalu satu foto seluruh panel dari jarak yang lebih jauh. Semakin jelas fotonya, semakin tepat konsultasinya.": "A close-up of the damaged area, plus one photo of the whole panel from farther away. The clearer the photos, the more accurate the consultation.",
    "Apakah ada biaya konsultasi?": "Is there a consultation fee?",
    "Tidak. Konsultasi gratis. Harga disampaikan tanpa biaya tersembunyi sebelum pengerjaan dimulai.": "No. Consultation is free. Prices are given with no hidden fees before the work starts.",
    "Apakah pengerjaannya bergaransi?": "Is the work guaranteed?",
    "Ya. Jika hasil kurang rapi, kami perbaiki. Tanyakan ketentuan lengkapnya saat konsultasi.": "Yes. If the result is not neat enough, we fix it. Ask about the full terms during your consultation.",
    "Lokasi dan jam buka": "Location and opening hours",
    "Jatirasa, Jatiasih, Bekasi, Jawa Barat. Dekat Grand Galaxy City dan Pasar Jatiasih.": "Jatirasa, Jatiasih, Bekasi, West Java. Near Grand Galaxy City and Pasar Jatiasih.",
    "Jam buka": "Opening hours",
    "Senin": "Monday",
    "Selasa": "Tuesday",
    "Rabu": "Wednesday",
    "Kamis": "Thursday",
    "Jumat": "Friday",
    "Sabtu": "Saturday",
    "Minggu": "Sunday",
    "09.00–18.00": "09:00–18:00",
    "Tutup": "Closed",
    "Peta dimuat dari Google hanya setelah Anda menekan tombol ini.": "The map loads from Google only after you press this button.",
    "Tampilkan peta": "Show map",
    "Peta lokasi Anugerah Perkasa Body Repair": "Map of the Anugerah Perkasa Body Repair location",
    "Kirim foto mobil Anda sekarang": "Send photos of your car now",
    "Kami balas lewat WhatsApp dengan penjelasan perbaikan dan harganya.": "We reply on WhatsApp with an explanation of the repair and the price.",
    "Bengkel body repair dan cat mobil di Jalan Raya Jatiasih, Bekasi.": "Auto body repair and car painting shop on Jalan Raya Jatiasih, Bekasi.",
    "Hubungi": "Contact",
    "Situs": "Site",
    "Privasi dan ketentuan": "Privacy and terms",
    "Kembali ke atas": "Back to top",
    "Foto di situs ini adalah foto ilustrasi dari Pexels (Imtiaz Ahmed, Jorge Romero, Vladan Rajkovic, Dextar Studio, Renee Razumov), bukan hasil pengerjaan bengkel. Rating dan jam buka mengacu pada Google Maps.": "Photos on this site are illustrative stock photos from Pexels (Imtiaz Ahmed, Jorge Romero, Vladan Rajkovic, Dextar Studio, Renee Razumov), not the shop’s own work. Rating and opening hours are based on Google Maps.",
    "Telepon": "Call",
    "Rute": "Route",
    "Aksi cepat": "Quick actions",
    "Foto ilustrasi: teknisi menyemprot cat pada bodi mobil di bengkel": "Illustrative photo: a technician spraying paint on a car body in a workshop",
    "Foto ilustrasi: bumper depan mobil kuning yang rusak dengan lampu pecah": "Illustrative photo: a damaged yellow car front bumper with a broken headlight",
    "Foto ilustrasi: bodi mobil yang baru dicat di ruang semprot": "Illustrative photo: a freshly painted car body in a spray booth",
    "Foto ilustrasi: rangka mobil putih di dalam ruang cat industri": "Illustrative photo: a white car frame inside an industrial paint booth",
    "Foto ilustrasi: pengecatan detail bagian mobil dari jarak dekat": "Illustrative photo: close-up of detailed paintwork on a car",
    "Foto ilustrasi: bagian dalam bengkel perbaikan mobil": "Illustrative photo: inside a car repair workshop",
    "Anugerah Perkasa Body Repair | Bengkel body repair dan cat mobil di Jatiasih, Bekasi": "Anugerah Perkasa Body Repair | Auto body repair and car painting in Jatiasih, Bekasi",
    "Perbaikan penyok, lecet, dan cat ulang mobil di Jatiasih, Bekasi. Rating Google Maps 4,6 dari 215 ulasan. Buka Senin–Sabtu. Konsultasi gratis lewat WhatsApp.": "Dent, scratch, and repaint work for cars in Jatiasih, Bekasi. Google Maps rating 4.6 from 215 reviews. Open Monday–Saturday. Free consultation on WhatsApp.",
    "Beranda": "Home",
    "Privasi dan ketentuan | Anugerah Perkasa Body Repair": "Privacy and terms | Anugerah Perkasa Body Repair",
    "Data apa yang dikumpulkan situs Anugerah Perkasa Body Repair, layanan pihak ketiga yang dipakai, dan ketentuan penggunaan informasi di situs.": "What data the Anugerah Perkasa Body Repair site collects, which third-party services it uses, and the terms for the information on the site.",
    "Diperbarui 28 Desember 2026": "Updated 28 December 2026",
    "Data yang kami kumpulkan": "Data we collect",
    "Tidak ada formulir, akun, atau iklan di situs ini. Kami memakai Cloudflare Web Analytics untuk menghitung kunjungan dan mengukur kecepatan halaman, tanpa cookie. Cloudflare menerima data seperti alamat halaman, situs asal, jenis browser dan perangkat, negara, dan waktu muat.": "This site has no forms, accounts, or ads. We use Cloudflare Web Analytics to count visits and measure page speed, without cookies. Cloudflare receives data such as the page address, the referring site, browser and device type, country, and load times.",
    "Satu pengecualian: pilihan bahasa Anda disimpan di browser Anda (localStorage) dan tidak dikirim ke mana pun.": "One exception: your language choice is saved in your browser (localStorage) and is not sent anywhere.",
    "Layanan pihak ketiga": "Third-party services",
    "Foto dari Pexels.": "Photos from Pexels.",
    "Saat halaman dibuka, browser Anda mengambil foto dari images.pexels.com, sehingga alamat IP Anda terlihat oleh Pexels.": "When the page opens, your browser loads photos from images.pexels.com, so Pexels can see your IP address.",
    "Peta Google.": "Google map.",
    "Peta tidak dimuat sampai Anda menekan tombol “Tampilkan peta”. Setelah itu, Google menerima permintaan dari browser Anda dan berlaku kebijakan privasi Google.": "The map does not load until you press the “Show map” button. After that, Google receives requests from your browser and Google’s privacy policy applies.",
    "WhatsApp, Instagram, dan Google Maps.": "WhatsApp, Instagram, and Google Maps.",
    "Tombol dan tautan membawa Anda ke layanan tersebut. Foto dan pesan yang Anda kirim lewat WhatsApp diterima oleh bengkel dan diatur oleh kebijakan WhatsApp.": "Buttons and links take you to those services. Photos and messages you send on WhatsApp are received by the shop and governed by WhatsApp’s policy.",
    "Penggunaan foto yang Anda kirim": "How we use photos you send",
    "Foto kerusakan yang Anda kirim lewat WhatsApp dipakai untuk konsultasi dan estimasi perbaikan mobil Anda.": "Photos of damage that you send on WhatsApp are used for consultation and for estimating the repair of your car.",
    "Ketentuan informasi di situs": "Terms for information on this site",
    "Foto di situs ini adalah foto ilustrasi, bukan hasil pengerjaan bengkel.": "Photos on this site are illustrative and are not the shop’s own work.",
    "Harga, lama pengerjaan, dan ketentuan garansi disampaikan saat konsultasi. Situs ini tidak memuat daftar harga.": "Prices, turnaround time, and warranty terms are given during consultation. This site has no price list.",
    "Rating dan jumlah ulasan mengacu pada halaman Google Maps bengkel dan dapat berubah.": "Rating and review count refer to the shop’s Google Maps page and may change.",
    "Jam buka dapat berubah pada hari libur. Hubungi bengkel sebelum datang.": "Opening hours may change on public holidays. Contact the shop before visiting.",
    "Kontak": "Contact",
    "Telepon atau WhatsApp 0878-7734-4450, Jalan Raya Jatiasih, Bekasi.": "Phone or WhatsApp 0878-7734-4450, Jalan Raya Jatiasih, Bekasi.",
    "Halaman tidak ditemukan | Anugerah Perkasa Body Repair": "Page not found | Anugerah Perkasa Body Repair",
    "Halaman ini tidak ada": "This page does not exist",
    "Alamat yang Anda buka tidak ditemukan. Mungkin salah ketik, atau halamannya sudah dipindahkan.": "The address you opened was not found. It may be a typo, or the page may have moved.",
    "Foto di situs ini hanya ilustrasi. Hasil pengerjaan bengkel yang sebenarnya ada di Instagram.": "Photos on this site are only illustrations. The shop’s actual work is on Instagram.",
    "Pekerjaan apa saja yang bisa dikerjakan?": "What kinds of work do you do?",
    "Perbaikan body (penyok, lecet, ringsek), cat ulang, dan cat oven. Kirim foto kerusakan dulu supaya kami bisa memberi gambaran.": "Body repair (dents, scratches, crushed panels), repainting, and oven painting. Send photos of the damage first so we can give you an idea.",
    "Bagaimana kalau saya ingin menelepon?": "What if I would rather call?",
    "Boleh. Hubungi 0878-7734-4450 pada Senin sampai Sabtu pukul 09.00–18.00.": "Of course. Call 0878-7734-4450 Monday to Saturday, 09:00–18:00.",
    "Apakah ada daftar harga di situs ini?": "Is there a price list on this site?",
    "Belum. Harga tergantung kerusakannya, jadi disampaikan saat konsultasi setelah kami melihat foto.": "Not yet. Prices depend on the damage, so they are given during consultation after we see your photos.",
    "Siapkan pesan WhatsApp Anda": "Prepare your WhatsApp message",
    "Pilih jenis kerusakan dan bagian mobil. Pesannya kami susunkan, Anda tinggal melampirkan foto.": "Choose the type of damage and the part of the car. We write the message, you just attach photos.",
    "Tiga foto yang membantu": "Three photos that help",
    "Dari dekat.": "Close up.",
    "Bagian yang rusak, fokus dan tidak buram.": "The damaged area, in focus and not blurry.",
    "Seluruh panel.": "The whole panel.",
    "Satu foto dari jarak lebih jauh agar posisinya terlihat.": "One photo from farther away so its position is clear.",
    "Dari samping.": "From the side.",
    "Dengan cahaya cukup agar kedalaman penyok terlihat.": "With enough light so the depth of a dent shows.",
    "Jenis kerusakan": "Type of damage",
    "Bagian mobil": "Part of the car",
    "Merek dan tipe mobil": "Car make and model",
    "(opsional)": "(optional)",
    "Contoh: Avanza 2018": "Example: Avanza 2018",
    "Pratinjau pesan": "Message preview",
    "Buka WhatsApp": "Open WhatsApp",
    "Salin pesan": "Copy message",
    "Salin alamat": "Copy address",
    "Penyok": "Dent",
    "Lecet": "Scratch",
    "Cat kusam": "Faded paint",
    "Cat mengelupas": "Peeling paint",
    "Ringsek": "Crushed",
    "Bumper depan": "Front bumper",
    "Bumper belakang": "Rear bumper",
    "Pintu": "Door",
    "Kap mesin": "Hood",
    "Fender": "Fender",
    "Atap": "Roof",
    "Bagasi": "Trunk",
    "Seluruh body": "Whole body",
    "Jam buka dikonfirmasi lewat panggilan telepon ke Google. Pada hari libur, hubungi bengkel dulu.": "Opening hours were confirmed to Google by phone call. On public holidays, contact the shop first.",
    "Mobil Anda, contoh: Avanza 2018": "Your car, for example: Avanza 2018",
    "Gratis": "Free",
    "konsultasi lewat WhatsApp": "consultation on WhatsApp",
    "Kembali ke beranda": "Back to home"
  };

  // Pre-filled WhatsApp messages
  var WA = {
    "Halo Anugerah Perkasa, saya ingin konsultasi perbaikan mobil. Ini foto kerusakannya.": "Hello Anugerah Perkasa, I would like a consultation for my car repair. Here are photos of the damage.",
    "Halo, saya ingin konsultasi perbaikan body mobil.": "Hello, I would like a consultation on car body repair.",
    "Halo, saya ingin konsultasi cat ulang mobil.": "Hello, I would like a consultation on repainting my car.",
    "Halo, saya ingin tanya soal cat oven.": "Hello, I have a question about oven painting."
  };

  var has = function (o, k) { return Object.prototype.hasOwnProperty.call(o, k); };
  var clean = function (s) { return s.trim().replace(/\s+/g, " "); };
  var textOrig = new WeakMap();
  var attrOrig = new WeakMap();
  var ATTRS = ["alt", "aria-label", "title", "placeholder"];
  var meta = document.querySelector('meta[name="description"]');
  var origTitle = document.title;
  var origDesc = meta ? meta.getAttribute("content") : "";

  document.querySelectorAll("q").forEach(function (q) { q.setAttribute("lang", "id"); });

  function translateText(lang) {
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var t = n.parentNode.nodeName;
        return t === "SCRIPT" || t === "STYLE" || t === "Q" ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
      }
    });
    var nodes = [], n;
    while ((n = walker.nextNode())) nodes.push(n);
    nodes.forEach(function (node) {
      if (!textOrig.has(node)) {
        var k = clean(node.nodeValue);
        if (!k || !has(EN, k)) return;
        textOrig.set(node, node.nodeValue);
      }
      var orig = textOrig.get(node);
      if (lang === "en") {
        var m = orig.match(/^(\s*)([\s\S]*?)(\s*)$/);
        node.nodeValue = m[1] + EN[clean(m[2])] + m[3];
      } else {
        node.nodeValue = orig;
      }
    });
  }

  function translateAttrs(lang) {
    document.querySelectorAll("[alt],[aria-label],[title],[placeholder]").forEach(function (el) {
      var saved = attrOrig.get(el) || {};
      ATTRS.forEach(function (a) {
        if (!el.hasAttribute(a)) return;
        if (!has(saved, a)) {
          var k = clean(el.getAttribute(a));
          if (!has(EN, k)) return;
          saved[a] = el.getAttribute(a);
        }
        el.setAttribute(a, lang === "en" ? EN[clean(saved[a])] : saved[a]);
      });
      attrOrig.set(el, saved);
    });
  }

  function translateLinks(lang) {
    document.querySelectorAll('a[href^="https://wa.me/"]:not([data-static])').forEach(function (a) {
      if (!attrOrig.has(a)) attrOrig.set(a, { href: a.getAttribute("href") });
      var base = attrOrig.get(a).href;
      var i = base.indexOf("?text=");
      if (i < 0) return;
      var text = decodeURIComponent(base.slice(i + 6));
      a.setAttribute("href", lang === "en" && has(WA, text) ? base.slice(0, i) + "?text=" + encodeURIComponent(WA[text]) : base);
    });
  }

  function setLang(lang, save) {
    if (lang !== "en") lang = "id";
    document.documentElement.lang = lang;
    translateText(lang);
    translateAttrs(lang);
    translateLinks(lang);
    document.title = lang === "en" && has(EN, origTitle) ? EN[origTitle] : origTitle;
    if (meta) meta.setAttribute("content", lang === "en" && has(EN, origDesc) ? EN[origDesc] : origDesc);
    document.querySelectorAll(".lang button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-l") === lang));
    });
    document.dispatchEvent(new CustomEvent("langchange"));
    if (save) {
      try { localStorage.setItem("lang", lang); } catch (e) { /* storage blocked: ignore */ }
    }
  }

  document.querySelectorAll(".lang button").forEach(function (b) {
    b.addEventListener("click", function () { setLang(b.getAttribute("data-l"), true); });
  });

  var start = "id";
  try {
    var q = new URLSearchParams(location.search).get("lang");
    start = q === "en" || q === "id" ? q : localStorage.getItem("lang") === "en" ? "en" : "id";
  } catch (e) { /* ignore */ }
  if (start === "en") setLang("en", false);
})();
