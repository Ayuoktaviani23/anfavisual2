/* ANFA VISUAL — logika halaman (tanpa framework, tanpa database).
   Semua data dibaca dari js/config.js. */
(function () {
  "use strict";
  var C = window.ANFA || {};
  var RM = !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
  var $ = function (id) { return document.getElementById(id); };

  /* ---------- util ---------- */
  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === "class") n.className = attrs[k];
      else if (k === "text") n.textContent = attrs[k];
      else n.setAttribute(k, attrs[k]);
    });
    (kids || []).forEach(function (c) { if (c) n.appendChild(c); });
    return n;
  }
  function icon(id, cls) {
    var s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    s.setAttribute("class", cls || "ico");
    s.setAttribute("aria-hidden", "true");
    var u = document.createElementNS("http://www.w3.org/2000/svg", "use");
    u.setAttribute("href", "#i-" + id);
    s.appendChild(u);
    return s;
  }
  function rp(n) { return "Rp" + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "."); }
  function rep(ch, n) { return new Array(n + 1).join(ch); }
  function validId(id) { return typeof id === "string" && /^[A-Za-z0-9_-]{10,}$/.test(id); }
  function waLink(text) { return "https://wa.me/" + C.wa.nomor + "?text=" + encodeURIComponent(text); }
  function wib(opts) {
    var parts = new Intl.DateTimeFormat("id-ID", opts).formatToParts(new Date()), o = {};
    parts.forEach(function (p) { o[p.type] = p.value; });
    return o;
  }

  /* ---------- toast ---------- */
  var toastT;
  function toast(msg) {
    var t = $("toast");
    t.textContent = msg;
    t.classList.add("on");
    clearTimeout(toastT);
    toastT = setTimeout(function () { t.classList.remove("on"); }, 2600);
  }

  /* ---------- percikan piksel saat klik ---------- */
  var COL = ["#F5B800", "#2FA4E7", "#1D4FD0", "#FFFFFF"];
  function burst(x, y) {
    if (RM || !document.body.animate) return;
    for (var i = 0; i < 10; i++) {
      (function (i) {
        var s = el("i", { class: "spark" });
        s.style.left = x + "px"; s.style.top = y + "px";
        s.style.background = COL[i % COL.length];
        s.style.border = "1px solid #102A7A";
        document.body.appendChild(s);
        var a = Math.random() * 6.283, d = 26 + Math.random() * 36;
        s.animate(
          [{ transform: "translate(-50%,-50%) scale(1)", opacity: 1 },
           { transform: "translate(" + (Math.cos(a) * d - 4) + "px," + (Math.sin(a) * d - 4) + "px) scale(0)", opacity: 0 }],
          { duration: 480 + Math.random() * 220, easing: "steps(6)" }
        ).onfinish = function () { s.remove(); };
      })(i);
    }
  }
  document.addEventListener("click", function (e) {
    var t = e.target.closest && e.target.closest(".btn,.card,.dt,.start__btn,.art__logo");
    if (!t) return;
    var x = e.clientX, y = e.clientY;
    if (!x && !y) { var r = t.getBoundingClientRect(); x = r.left + r.width / 2; y = r.top + r.height / 2; }
    burst(x, y);
  });

  /* ---------- intro: kucing terbuka lalu masuk web ---------- */
  var promo = C.promo && C.promo.aktif && C.promo.kode ? C.promo : null;
  (function () {
    var boot = $("boot"), akar = document.documentElement, timer = [], putaran = 0;
    clearTimeout(window.anfaAman);
    function nanti(fn, ms) { timer.push(setTimeout(fn, ms)); }
    function stop() { timer.forEach(clearTimeout); timer = []; }
    function selesai() {
      stop();
      akar.classList.remove("pakai-intro", "intro-buka");
      boot.classList.remove("tampil", "terbuka");
      document.body.classList.remove("booting");
    }
    function buka() {
      if (boot.classList.contains("terbuka")) return;
      stop();
      boot.classList.add("tampil", "terbuka");
      akar.classList.add("intro-buka");
      document.body.classList.remove("booting");
      nanti(selesai, 2200);
    }
    function mulai() {
      stop();
      var ini = ++putaran;
      akar.classList.remove("intro-buka");
      boot.classList.remove("tampil", "terbuka");
      akar.classList.add("pakai-intro");
      document.body.classList.add("booting");
      // tunggu gambar siap supaya kucing tidak muncul patah-patah
      var siap = Array.prototype.map.call(boot.querySelectorAll("img"), function (i) {
        return i.decode ? i.decode().catch(function () {}) : null;
      });
      var jalan = false;
      function main() {
        if (jalan || ini !== putaran) return;
        jalan = true;
        void boot.offsetWidth;
        boot.classList.add("tampil");
        nanti(buka, 2600);
      }
      Promise.all(siap).then(main);
      nanti(main, 1500);
    }
    boot.addEventListener("click", buka);
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") selesai(); });
    $("ulang").addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "instant" }); mulai(); });
    if (C.intro !== false && akar.classList.contains("pakai-intro")) mulai();
    else selesai();
  })();

  /* ---------- jam taskbar (WIB) ---------- */
  function tick() {
    var o = wib({ hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "Asia/Jakarta" });
    var t = $("jam");
    t.textContent = (o.hour || "--") + ":" + (o.minute || "--");
    t.setAttribute("datetime", new Date().toISOString());
  }
  tick();
  setInterval(function () { if (!document.hidden) tick(); }, 20000);

  /* ---------- menu Mulai ---------- */
  var sb = $("startBtn"), sm = $("startMenu");
  function menu(open) { sb.setAttribute("aria-expanded", open ? "true" : "false"); sm.hidden = !open; }
  sb.addEventListener("click", function () { menu(sm.hidden); });
  document.addEventListener("click", function (e) {
    if (!sm.hidden && !sm.contains(e.target) && !sb.contains(e.target)) menu(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !sm.hidden) { menu(false); sb.focus(); }
  });
  sm.addEventListener("click", function (e) { if (e.target.tagName === "A") menu(false); });

  /* ---------- tombol jendela: ciutkan / perbesar / tutup ---------- */
  document.querySelectorAll(".win").forEach(function (w) {
    var c = w.querySelector(".win__ctrl");
    if (!c) return;
    var nm = ((w.querySelector(".win__title") || {}).textContent || "jendela").replace(/\.exe$/, "");
    function b(txt, label, fn) {
      var x = el("button", { type: "button", "aria-label": label + " " + nm, text: txt });
      x.addEventListener("click", fn);
      c.appendChild(x);
      return x;
    }
    var mn = b("_", "Ciutkan", function () {
      var m = w.classList.toggle("is-min");
      mn.setAttribute("aria-label", (m ? "Buka kembali " : "Ciutkan ") + nm);
      mn.setAttribute("aria-expanded", m ? "false" : "true");
    });
    mn.setAttribute("aria-expanded", "true");
    b("□", "Perbesar", function () { toast("Jendela sudah dalam ukuran penuh."); });
    b("×", "Tutup", function () {
      toast("Eits, jendela ini tidak bisa ditutup. Coba tombol _ untuk menciutkan.");
      if (RM) return;
      w.classList.remove("shake"); void w.offsetWidth; w.classList.add("shake");
    });
  });

  /* ---------- logo: klik berkali-kali ---------- */
  var lc = 0;
  $("logoBtn").addEventListener("click", function () {
    lc++;
    if (lc === 5) { toast("Kamu menemukan telur paskah! Sebut kata 'KECE' di chat, siapa tahu ada kejutan."); lc = 0; }
  });

  /* ---------- teks umum ---------- */
  var layanan = Array.isArray(C.layanan) ? C.layanan : [];
  var harga = layanan.filter(function (s) { return s.harga > 0; }).map(function (s) { return s.harga; });
  var termurah = harga.length ? Math.min.apply(null, harga) : 0;
  document.querySelectorAll("[data-harga-mulai]").forEach(function (n) { if (termurah) n.textContent = rp(termurah); });
  document.querySelectorAll("[data-revisi]").forEach(function (n) {
    if (C.revisi) n.textContent = C.revisi.charAt(0).toUpperCase() + C.revisi.slice(1) + ".";
  });
  if (C.revisi) { var rv = C.revisi.split(" "); $("sticker").innerHTML = ""; $("sticker").appendChild(document.createTextNode(rv[0] + " " + (rv[1] || ""))); $("sticker").appendChild(document.createElement("br")); $("sticker").appendChild(document.createTextNode(rv.slice(2).join(" "))); }
  $("heroWa").href = waLink(C.wa.pesanUmum);
  $("kontakWa").href = waLink(C.wa.pesanUmum);
  $("footWa").textContent = C.wa.tampil;
  $("tahun").textContent = new Date().getFullYear();

  [["linkIg", C.sosmed && C.sosmed.instagram], ["linkTt", C.sosmed && C.sosmed.tiktok]].forEach(function (p) {
    var a = $(p[0]);
    if (p[1] && /^https:\/\//.test(p[1])) { a.href = p[1]; a.hidden = false; }
  });

  var chips = $("chips");
  [
    C.statistik && C.statistik.pesananSelesai ? C.statistik.pesananSelesai + " pesanan selesai" : "",
    C.revisi || "",
    termurah ? "Mulai " + rp(termurah) : "",
    "Order via WhatsApp"
  ].filter(Boolean).forEach(function (t) { chips.appendChild(el("li", { text: t })); });

  var pb = C.pembukaan || {};
  if (pb.aktif) {
    $("heroBuka").hidden = false;
    $("heroBukaLabel").textContent = pb.label || "Harga Pembukaan";
    $("heroBukaCat").textContent = pb.catatan || "";
    $("bukaBar").hidden = false;
    $("bukaLabel").textContent = pb.label || "Harga Pembukaan";
    $("bukaCat").textContent = pb.catatan || "";
  }
  if (promo && promo.tampilkan) {
    $("promo").hidden = false;
    $("promoJudul").textContent = C.promo.judul || "Promo";
    $("promoKet").textContent = C.promo.keterangan || "";
    $("promoKode").textContent = C.promo.kode;
  }

  $("faqWa").href = waLink(C.wa.pesanUmum);
  /* ---------- kata berganti di judul ---------- */
  (function () {
    var words = C.kataKunci || [], mark = $("kata");
    if (RM || words.length < 2) return;
    var wi = 0, ci = words[0].length, del = true;
    function loop() {
      if (document.hidden) return setTimeout(loop, 600);
      var w = words[wi];
      if (del) {
        ci--; mark.textContent = w.slice(0, ci) || " ";
        if (ci <= 0) { del = false; wi = (wi + 1) % words.length; return setTimeout(loop, 220); }
        return setTimeout(loop, 45);
      }
      var nw = words[wi];
      ci++; mark.textContent = nw.slice(0, ci);
      if (ci >= nw.length) { del = true; return setTimeout(loop, 2000); }
      setTimeout(loop, 85);
    }
    setTimeout(loop, 2200);
  })();

  /* ---------- parallax hero ---------- */
  (function () {
    var art = document.querySelector(".hero__art");
    if (RM || !art || !matchMedia("(pointer:fine)").matches) return;
    document.querySelector(".hero").addEventListener("pointermove", function (e) {
      var r = art.getBoundingClientRect();
      var dx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / r.width));
      var dy = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / r.height));
      art.style.setProperty("--dx", dx.toFixed(3));
      art.style.setProperty("--dy", dy.toFixed(3));
    });
  })();

  /* ---------- animasi muncul + penanda bagian aktif ---------- */
  (function () {
    var rev = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) { rev.forEach(function (n) { n.classList.add("in"); }); return; }
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } });
    }, { threshold: 0.08 });
    rev.forEach(function (n) { io.observe(n); });
    setTimeout(function () { rev.forEach(function (n) { n.classList.add("in"); }); }, 4000);

    var links = document.querySelectorAll(".topnav a");
    var spy = new IntersectionObserver(function (en) {
      en.forEach(function (x) {
        if (!x.isIntersecting) return;
        links.forEach(function (a) {
          if (a.getAttribute("href") === "#" + x.target.id) a.setAttribute("aria-current", "true");
          else a.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    ["katalog", "layanan", "portofolio", "testimoni", "bantuan", "kontak"].forEach(function (id) { var s = $(id); if (s) spy.observe(s); });
  })();

  /* ---------- layanan + struk ---------- */
  var sel = {};                       // id -> { qty, text }
  var grid = $("grid");
  var refs = {};
  var REF = (function () {
    var o = wib({ day: "2-digit", month: "2-digit", timeZone: "Asia/Jakarta" });
    var abc = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789", s = "";
    for (var i = 0; i < 4; i++) s += abc.charAt(Math.floor(Math.random() * abc.length));
    return "AV-" + o.day + o.month + "-" + s;
  })();

  layanan.forEach(function (s) {
    var priced = s.harga > 0;
    var add = el("button", { class: "btn add", type: "button", text: "Tambah ke pesanan" });
    var minus = el("button", { type: "button", "aria-label": "Kurangi jumlah " + s.nama, text: "−" });
    var plus = el("button", { type: "button", "aria-label": "Tambah jumlah " + s.nama, text: "+" });
    var out = el("output", { "aria-label": "Jumlah " + s.nama, text: "1" });
    var sub = el("span", { class: "sub", text: "" });
    var rm = el("button", { class: "btn rm", type: "button", text: "Hapus dari pesanan" });
    var customIn = null;
    var panelKids = [];
    if (!s.custom) panelKids.push(el("div", { class: "stepper" }, [minus, out, plus, sub]));
    if (s.custom) {
      customIn = el("input", { type: "text", maxlength: "120", placeholder: "Contoh: banner, sampul buku, dll." });
      panelKids.push(el("label", { class: "custom-in" }, [document.createTextNode("Layanan apa yang kamu mau?"), customIn]));
    }
    panelKids.push(rm);
    var picked = el("div", { class: "picked" }, panelKids);

    var priceEl;
    if (priced) {
      priceEl = el("p", { class: "card__price" }, [
        document.createTextNode("Mulai dari"),
        el("b", {}, [document.createTextNode(rp(s.harga)), el("small", { text: s.satuan ? " / " + s.satuan : "" })])
      ]);
    } else {
      priceEl = el("p", { class: "card__price" }, [el("b", { class: "tbd", text: "Harga dibahas di WA" })]);
    }

    var card = el("li", { class: "card" + (s.custom ? " card--custom" : "") }, [
      el("div", { class: "card__bar" }, [icon(s.icon), el("span", { text: s.file })]),
      el("div", { class: "card__body" }, [
        el("h3", { text: s.nama }),
        el("p", { class: "card__desc", text: s.desc }),
        priceEl,
        el("div", { class: "card__ctl" }, [add, picked])
      ])
    ]);

    function setQty(q) {
      q = Math.max(1, Math.min(99, q));
      sel[s.id].qty = q;
      update();
    }
    add.addEventListener("click", function () {
      sel[s.id] = { qty: 1, text: "" };
      toast(s.nama + " masuk ke struk.");
      update();
      (customIn || plus).focus();
    });
    minus.addEventListener("click", function () { setQty(sel[s.id].qty - 1); });
    plus.addEventListener("click", function () { setQty(sel[s.id].qty + 1); });
    rm.addEventListener("click", function () {
      delete sel[s.id];
      if (customIn) customIn.value = "";
      update();
      add.focus();
    });
    if (customIn) customIn.addEventListener("input", function () { if (sel[s.id]) { sel[s.id].text = customIn.value.trim(); update(); } });

    refs[s.id] = { card: card, minus: minus, out: out, sub: sub, s: s, priced: priced };
    grid.appendChild(card);
  });

  ["fNama", "fTenggat", "fCatatan", "fKode"].forEach(function (id) {
    $(id).addEventListener("input", function () {
      if (id === "fKode") { var v = this.value.toUpperCase(); if (v !== this.value) this.value = v; }
      update();
    });
  });
  var today = wib({ year: "numeric", month: "2-digit", day: "2-digit", timeZone: "Asia/Jakarta" });
  $("fTenggat").min = today.year + "-" + today.month + "-" + today.day;

  function model() {
    var items = [], total = 0, tbd = false;
    layanan.forEach(function (s) {
      var e = sel[s.id];
      if (!e) return;
      var sub = s.harga * e.qty;
      if (s.harga > 0) total += sub; else tbd = true;
      items.push({ s: s, qty: e.qty, text: e.text || "", sub: sub });
    });
    var tg = $("fTenggat").value, tgText = "";
    if (/^\d{4}-\d{2}-\d{2}$/.test(tg)) {
      tgText = new Intl.DateTimeFormat("id-ID", { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(tg + "T00:00:00Z"));
    }
    var kode = $("fKode").value.trim();
    var persen = promo && kode === promo.kode ? (promo.diskon || 0) : 0;
    var potongan = Math.round(total * persen / 100);
    return {
      items: items, total: total - potongan, subtotal: total, potongan: potongan, persen: persen, tbd: tbd,
      nama: $("fNama").value.trim(), catatan: $("fCatatan").value.trim(),
      kode: kode, tenggat: tgText
    };
  }
  function now() {
    var o = wib({ day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "Asia/Jakarta" });
    return o.day + " " + o.month + " " + o.year + ", " + o.hour + ":" + o.minute + " WIB";
  }

  /* ----- teks WhatsApp bergaya struk ----- */
  var W = 30;
  function pad(l, r) {
    var n = W - l.length - r.length;
    if (n < 1) { l = l.slice(0, Math.max(1, W - r.length - 1)); n = W - l.length - r.length; }
    return l + rep(" ", n) + r;
  }
  function center(t) { var n = Math.max(0, Math.floor((W - t.length) / 2)); return rep(" ", n) + t; }
  function wrap(t, w, ind) {
    var out = [], cur = "";
    t.split(/\s+/).forEach(function (word) {
      while (word.length > w - ind.length) { if (cur) { out.push(cur); cur = ""; } out.push(word.slice(0, w - ind.length)); word = word.slice(w - ind.length); }
      if ((cur + " " + word).trim().length > w - ind.length) { out.push(cur); cur = word; } else cur = (cur + " " + word).trim();
    });
    if (cur) out.push(cur);
    return out.map(function (l) { return ind + l; });
  }
  function buildText(m) {
    var st = C.struk || {};
    var tail = [];
    if (m.nama) tail.push("👤 *Nama:* " + m.nama);
    if (m.tenggat) tail.push("📅 *Dibutuhkan:* " + m.tenggat);
    if (m.kode) tail.push("🎟️ *Kode promo:* " + m.kode);
    if (m.catatan) tail.push("📝 *Kebutuhan:*\n" + m.catatan);

    if (!m.items.length) {
      var t = "Halo ANFA Visual! Saya mau tanya dulu soal jasa desain dan editing.";
      return tail.length ? t + "\n\n" + tail.join("\n") : t;
    }
    var L = [];
    L.push(rep("=", W)); L.push(center("ANFA VISUAL")); L.push(center(st.slogan ? st.slogan.replace(/·/g, "+") : "Design + Edit + Create")); L.push(rep("=", W));
    L.push("No  : " + REF); L.push("Tgl : " + now()); L.push(rep("-", W));
    m.items.forEach(function (i) {
      L.push(pad(i.qty + "x " + i.s.nama, i.s.harga > 0 ? rp(i.sub) : "dibahas"));
      if (i.text) wrap(i.text, W, "   ").forEach(function (x) { L.push(x); });
    });
    L.push(rep("-", W));
    if (m.potongan) { L.push(pad("Subtotal", rp(m.subtotal))); L.push(pad("Diskon " + m.persen + "%", "-" + rp(m.potongan))); }
    L.push(pad("ESTIMASI", rp(m.total)));
    if (m.tbd) L.push("+ layanan lain (dibahas)");
    if (pb.aktif) L.push("* " + (pb.label || "Harga Pembukaan"));
    L.push(rep("=", W));
    var head = "🧾 *" + (st.judul || "STRUK PESANAN") + "*\n✨ *ANFA VISUAL* ✨\n\n";
    var foot = "\n\n_" + (st.penutup || "Terima kasih!") + "_ 🙏";
    return head + "```\n" + L.join("\n") + "\n```" + (tail.length ? "\n\n" + tail.join("\n") : "") + foot;
  }

  /* ----- struk di layar ----- */
  function row(l, r, cls) { return el("div", { class: "rc-row" + (cls ? " " + cls : "") }, [el("span", { text: l }), el("span", { text: r })]); }
  function sep(solid) { return el("hr", { class: "rc-sep" + (solid ? " rc-sep--solid" : "") }); }
  function renderReceipt(m) {
    var r = $("receipt");
    r.textContent = "";
    r.appendChild(el("div", { class: "rc-head" }, [el("b", { text: "ANFA VISUAL" }), el("span", { text: (C.struk && C.struk.slogan) || "Design · Edit · Create" })]));
    r.appendChild(sep(true));
    r.appendChild(row("No", REF));
    r.appendChild(row("Tgl", now()));
    r.appendChild(row("Nama", m.nama || "-"));
    r.appendChild(sep());
    if (!m.items.length) {
      r.appendChild(el("p", { class: "rc-empty", text: "Belum ada layanan. Pilih di sebelah kiri." }));
    } else {
      m.items.forEach(function (i) {
        r.appendChild(row(i.qty + "x " + i.s.nama, i.s.harga > 0 ? rp(i.sub) : "dibahas"));
        if (i.text) r.appendChild(el("p", { class: "rc-sub", text: i.text }));
      });
    }
    r.appendChild(sep());
    if (m.potongan) { r.appendChild(row("Subtotal", rp(m.subtotal))); r.appendChild(row("Diskon " + m.persen + "%", "-" + rp(m.potongan))); }
    r.appendChild(row("ESTIMASI", rp(m.total), "tot"));
    if (m.tbd) r.appendChild(el("p", { class: "rc-note", text: "+ layanan lain (dibahas)" }));
    if (pb.aktif) r.appendChild(el("p", { class: "rc-note", text: "* " + (pb.label || "Harga Pembukaan") }));
    if (m.tenggat || m.kode || m.catatan) {
      r.appendChild(sep());
      if (m.tenggat) r.appendChild(el("p", { class: "rc-note" }, [el("b", { text: "Dibutuhkan" }), document.createTextNode(m.tenggat)]));
      if (m.kode) r.appendChild(el("p", { class: "rc-note" }, [el("b", { text: "Kode promo" }), document.createTextNode(m.kode)]));
      if (m.catatan) r.appendChild(el("p", { class: "rc-note" }, [el("b", { text: "Kebutuhan" }), document.createTextNode(m.catatan)]));
    }
    r.appendChild(el("div", { class: "rc-bar" }));
    r.appendChild(el("p", { class: "rc-thx", text: "Terima kasih!" }));
  }

  var stampT;
  function setStamp(txt, pop) {
    var s = $("stamp");
    s.textContent = txt;
    if (pop && !RM) { s.classList.remove("pop"); void s.offsetWidth; s.classList.add("pop"); }
  }
  var strukVisible = false;
  function update() {
    var m = model();
    layanan.forEach(function (s) {
      var r = refs[s.id], e = sel[s.id], on = !!e;
      r.card.classList.toggle("is-on", on);
      if (on && !s.custom) {
        r.out.textContent = e.qty;
        r.minus.disabled = e.qty <= 1;
        r.sub.textContent = r.priced ? rp(s.harga * e.qty) : "";
      }
    });
    renderReceipt(m);
    var n = m.items.length;
    if (!stampT) setStamp(n ? "SIAP KIRIM" : "KOSONG");
    $("kirimWa").href = waLink(buildText(m));
    $("statObj").textContent = layanan.length + " jasa";
    $("statPilih").textContent = n + " dipilih";
    $("dock").hidden = !n || strukVisible;
    $("dockInfo").textContent = n + " layanan · " + rp(m.total);
  }

  $("kirimWa").addEventListener("click", function () {
    this.href = waLink(buildText(model()));
    clearTimeout(stampT);
    setStamp("TERKIRIM", true);
    toast("Membuka WhatsApp… tinggal tekan kirim.");
    stampT = setTimeout(function () { stampT = null; update(); }, 3000);
  });
  $("salin").addEventListener("click", function () {
    var text = buildText(model());
    function ok() { toast("Teks struk disalin. Tempel di WhatsApp."); }
    function fallback() {
      var ta = el("textarea", { "aria-hidden": "true", style: "position:fixed;left:-999px;top:0" });
      ta.value = text; document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); ok(); } catch (e) { toast("Gagal menyalin. Salin manual dari struk."); }
      ta.remove();
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(ok, fallback);
    else fallback();
  });
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (en) { strukVisible = en[0].isIntersecting; update(); }, { threshold: 0.2 }).observe($("struk"));
  }
  update();

  /* ---------- Google Drive ---------- */
  function driveThumb(id) { return "https://drive.google.com/thumbnail?id=" + id + "&sz=w900"; }
  function driveFile(id) { return "https://drive.google.com/file/d/" + id + "/view"; }
  function driveFolder(id) { return "https://drive.google.com/drive/folders/" + id; }
  var drv = C.drive || {};

  function thumbImg(id, judul) {
    var img = el("img", { class: "thumb", src: driveThumb(id), alt: judul || "Karya ANFA Visual", loading: "lazy", referrerpolicy: "no-referrer" });
    img.addEventListener("error", function () {
      img.replaceWith(el("span", { class: "fallback" }, [icon("drive", "ico"), el("span", { text: "Buka file di Google Drive" })]));
    });
    return img;
  }
  function kosong(judul, teks, label, href) {
    return el("div", { class: "kosong" }, [
      el("h3", { text: judul }), el("p", { text: teks }),
      el("a", { class: "btn", href: href, text: label, target: /^https?:/.test(href) ? "_blank" : "_self", rel: "noopener" })
    ]);
  }
  function embed(folderId, judul) {
    return el("div", { class: "embed" }, [
      el("p", { class: "embed__bar" }, [icon("drive"), el("span", { text: judul.replace(" di Google Drive", "") }), el("small", { text: "Update otomatis" })]),
      el("iframe", { src: "https://drive.google.com/embeddedfolderview?id=" + folderId + "#grid", title: judul, loading: "lazy", referrerpolicy: "no-referrer" })
    ]);
  }
  function listFolder(folder, key) {
    var q = new URLSearchParams({
      q: "'" + folder + "' in parents and trashed=false",
      fields: "files(id,name,mimeType)", orderBy: "createdTime desc", pageSize: "60", key: key
    });
    return fetch("https://www.googleapis.com/drive/v3/files?" + q.toString())
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (j) {
        return (j.files || []).filter(function (f) { return /^(image|video)\//.test(f.mimeType); })
          .map(function (f) { return { id: f.id, judul: drv.tampilkanNamaFile ? f.name.replace(/\.[^.]+$/, "") : "" }; });
      });
  }
  function draw(box, items, mode, label) {
    box.textContent = "";
    function fig(i, cls) {
      var kids = [thumbImg(i.id, i.judul || label)];
      if (i.judul) kids.push(el("span", { class: "cap", text: i.judul }));
      return el("figure", {}, [el("a", { href: driveFile(i.id), target: "_blank", rel: "noopener", "aria-label": (i.judul || label) + ", buka di Google Drive" }, kids)]);
    }
    if (mode === "rail") {
      var rail = el("div", { class: "rail", tabindex: "0", role: "region", "aria-label": "Daftar " + label + ", geser ke samping" });
      items.slice(0, 12).forEach(function (i) { rail.appendChild(fig(i)); });
      box.appendChild(rail);
      if (items.length > 1) {
        var prev = el("button", { class: "btn", type: "button", "aria-label": "Geser ke kiri", text: "←" });
        var next = el("button", { class: "btn", type: "button", "aria-label": "Geser ke kanan", text: "→" });
        prev.addEventListener("click", function () { rail.scrollBy({ left: -rail.clientWidth * 0.8, behavior: RM ? "auto" : "smooth" }); });
        next.addEventListener("click", function () { rail.scrollBy({ left: rail.clientWidth * 0.8, behavior: RM ? "auto" : "smooth" }); });
        box.appendChild(el("div", { class: "rail-nav" }, [prev, next]));
      }
    } else {
      var g = el("div", { class: "gal" });
      items.slice(0, 12).forEach(function (i) { g.appendChild(fig(i)); });
      box.appendChild(g);
    }
  }
  function section(cfg, boxId, linkId, mode, label, empty) {
    var box = $(boxId);
    var items = (cfg.item || []).filter(function (i) { return validId(i.id); });
    var folder = validId(cfg.folderId) ? cfg.folderId : "";
    if (folder) { var a = $(linkId); a.href = driveFolder(folder); a.hidden = false; }
    if (items.length) return draw(box, items, mode, label);
    if (folder && drv.apiKey) {
      box.appendChild(el("div", { class: "skel", role: "status", "aria-label": "Memuat " + label }));
      return listFolder(folder, drv.apiKey).then(function (list) {
        if (list.length) draw(box, list, mode, label);
        else { box.textContent = ""; box.appendChild(embed(folder, empty.embedTitle)); }
      }).catch(function () { box.textContent = ""; box.appendChild(embed(folder, empty.embedTitle)); });
    }
    if (folder) return box.appendChild(embed(folder, empty.embedTitle));
    box.appendChild(kosong(empty.judul, empty.teks, empty.label, empty.href));
  }

  section(drv.portofolio || {}, "portoBox", "portoDrive", "grid", "portofolio", {
    judul: "Portofolio segera hadir",
    teks: "Mau lihat contoh karya dulu? Minta langsung lewat WhatsApp.",
    label: "Minta contoh karya",
    href: waLink("Halo ANFA Visual, boleh minta contoh karya/portofolionya?"),
    embedTitle: "Portofolio ANFA Visual di Google Drive"
  });
  section(drv.testimoni || {}, "testiBox", "testiDrive", "rail", "testimoni", {
    judul: "Jadilah pelanggan kami",
    teks: "Testimoni pelanggan akan tampil di sini. Pesan sekarang dan jadi yang pertama.",
    label: "Pilih layanan", href: "#layanan",
    embedTitle: "Testimoni pelanggan ANFA Visual di Google Drive"
  });

  /* ---------- tanya jawab ---------- */
  var faq = $("faq");
  (C.faq || []).forEach(function (f) {
    faq.appendChild(el("details", {}, [el("summary", { text: f.t }), el("p", { text: f.j })]));
  });
})();
