(function () {
  "use strict";
  var KEY = "baihe-arsip-theme";
  var html = document.documentElement;
  var script = document.currentScript;
  var base = script ? new URL("../", script.src) : new URL("./", location.href);
  var theme = "light";

  function read() {
    try { return localStorage.getItem(KEY) === "dark" ? "dark" : "light"; }
    catch (e) { return theme; }
  }
  function icon(paths) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + paths + '</svg>';
  }
  var moon = icon('<path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7Z"/>');
  var sun = icon('<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>');
  var home = icon('<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1Z"/>');
  var search = icon('<circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/>');
  var books = icon('<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>');

  function apply(value) {
    theme = value === "dark" ? "dark" : "light";
    html.setAttribute("data-arsip-theme", theme);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "theme-color";
      document.head.appendChild(meta);
    }
    meta.content = theme === "dark" ? "#242526" : "#FFFFFF";
    var btn = document.getElementById("arsip-fb-toggle");
    if (btn) {
      var label = theme === "dark" ? "Aktifkan mode terang" : "Aktifkan mode gelap";
      btn.innerHTML = theme === "dark" ? sun : moon;
      btn.setAttribute("aria-label", label);
      btn.setAttribute("title", label);
      btn.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
    }
  }
  apply(read());

  window.addEventListener("storage", function (e) {
    if (e.key === KEY || e.key === null) apply(read());
  });
  window.addEventListener("pageshow", function () { apply(read()); });

  if (!document.querySelector('meta[http-equiv="refresh"]')) {
    var readable = document.createElement("script");
    readable.src = new URL("assets/readable.js?v=link20270102", base).href;
    readable.defer = true;
    document.head.appendChild(readable);
  }

  function focusSearch() {
    var input = document.querySelector('#root [class$="-searchbox"] input, #root input[type="search"], #root input[type="text"], #root input:not([type])');
    if (!input) {
      location.href = new URL("index.html#cari", base).href;
      return;
    }
    var y = input.getBoundingClientRect().top + window.scrollY - 116;
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({top: Math.max(0, y), behavior: reduce ? "auto" : "smooth"});
    try { input.focus({preventScroll: true}); } catch (e) { input.focus(); }
  }

  function mount() {
    if (document.getElementById("arsip-fb-header") || !document.getElementById("root")) return;
    var path = location.pathname;
    var isHome = path === base.pathname || path === base.pathname + "index.html";
    var header = document.createElement("div");
    header.id = "arsip-fb-header";
    header.className = "arsip-fb-header";
    header.setAttribute("role", "banner");
    header.innerHTML =
      '<div class="arsip-fb-bar">' +
        '<a class="arsip-fb-brand" href="' + new URL("index.html", base).href + '">' +
          '<img class="arsip-fb-logo" src="' + new URL("favicon.svg?v=fb1", base).href + '" alt="" width="40" height="40">' +
          '<span class="arsip-fb-brandname">Baihe <em>Arsip</em></span>' +
        '</a>' +
        '<form class="arsip-fb-search" id="arsip-fb-form" role="search">' +
          '<label class="arsip-fb-sr" for="arsip-fb-query">Cari novel</label>' +
          '<input id="arsip-fb-query" type="search" placeholder="Cari judul, penulis, rak…" autocomplete="off">' +
          '<button type="submit" aria-label="Cari">Cari</button>' +
        '</form>' +
        '<div class="arsip-fb-controls">' +
          '<button type="button" class="arsip-fb-icon" id="arsip-fb-toggle" aria-label="Aktifkan mode gelap"></button>' +
        '</div>' +
      '</div>' +
      '<nav class="arsip-fb-nav" aria-label="Navigasi Baihe Arsip">' +
        '<a href="' + new URL("index.html", base).href + '"' + (isHome ? ' class="active" aria-current="page"' : '') + '>' + home + '<span>Beranda</span></a>' +
        '<a href="#" id="arsip-fb-trope">' + books + '<span>Kurasi Trope</span></a>' +
        '<a href="' + new URL("rak/novel-baihe-paling-banyak-disukai.html", base).href + '" id="arsip-fb-popular">' + icon('<path d="M7 10v10H3V10zM7 10l5-7c1.5 0 2.3 1 2 2.5L13 9h5.5a2 2 0 0 1 2 2.4l-1.5 7A2 2 0 0 1 17 20H7"/>') + '<span>Terpopuler</span></a>' +
      '</nav>';
    header.querySelector("#arsip-fb-trope").href = new URL("rak/kurasi-berdasarkan-trope.html", base).href;
    var activePages = {
      "arsip-fb-trope": "4e8166a1-18df-47c7-9f35-438317db68f7",
      "arsip-fb-popular": "2afeee0b-4aea-45c4-be4e-ab57257c19db"
    };
    Object.keys(activePages).forEach(function (id) {
      if (path.indexOf(activePages[id]) !== -1) {
        var link = header.querySelector("#" + id);
        link.classList.add("active");
        link.setAttribute("aria-current", "page");
      }
    });
    document.body.insertBefore(header, document.body.firstChild);
    document.getElementById("arsip-fb-toggle").addEventListener("click", function () {
      var next = theme === "dark" ? "light" : "dark";
      try { localStorage.setItem(KEY, next); } catch (e) {}
      apply(next);
    });
    var hq = document.getElementById("arsip-fb-query");
    function pageInput() {
      var list = document.querySelectorAll('#root [class$="-searchbox"] input, #root input[type="search"], #root input[type="text"], #root input:not([type])');
      for (var i = 0; i < list.length; i++) { if (!list[i].disabled) return list[i]; }
      return null;
    }
    function setValue(input, value) {
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set.call(input, value);
      input.dispatchEvent(new Event("input", { bubbles: true }));
      input.dispatchEvent(new Event("change", { bubbles: true }));
    }
    var PENDING = "baihe-arsip-cari";
    function runSearch(value, focus) {
      var input = pageInput();
      if (!input) return false;
      setValue(input, value);
      if (focus) focusSearch();
      return true;
    }
    hq.addEventListener("input", function () { runSearch(hq.value, false); });
    document.getElementById("arsip-fb-form").addEventListener("submit", function (e) {
      e.preventDefault();
      if (runSearch(hq.value, true)) { hq.blur(); return; }
      try { sessionStorage.setItem(PENDING, hq.value); } catch (err) {}
      location.href = new URL("index.html", base).href;
    });
    document.addEventListener("input", function (e) {
      if (e.target !== hq && e.target === pageInput()) hq.value = e.target.value;
    });
    var pendingQ = null;
    try { pendingQ = sessionStorage.getItem(PENDING); if (pendingQ !== null) sessionStorage.removeItem(PENDING); } catch (e) {}
    if (pendingQ !== null) {
      var pq = 0;
      var pt = setInterval(function () {
        pq++;
        if (pageInput()) { clearInterval(pt); hq.value = pendingQ; runSearch(pendingQ, true); }
        else if (pq > 50) clearInterval(pt);
      }, 100);
    }
    apply(theme);

    if (location.hash === "#cari") {
      var tries = 0;
      var timer = setInterval(function () {
        tries++;
        if (document.querySelector("#root input")) {
          clearInterval(timer);
          focusSearch();
        } else if (tries > 40) clearInterval(timer);
      }, 100);
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();
})();

/* Sesuaikan posisi pencarian dengan tinggi header */
(function () {
  function init() {
    var header = document.querySelector(".arsip-fb-header");
    if (!header) {
      var tries = 0;
      var timer = setInterval(function () {
        header = document.querySelector(".arsip-fb-header");
        if (header || ++tries > 40) { clearInterval(timer); if (header) start(); }
      }, 100);
      return;
    }
    start();
    function start() {
      function update() {
        var h = header.getBoundingClientRect().height;
        if (h > 0) {
          var value = Math.floor(h) + "px";
          if (document.documentElement.style.getPropertyValue("--fix-header-height") !== value)
            document.documentElement.style.setProperty("--fix-header-height", value);
        }
      }
      update();
      if (window.ResizeObserver) new ResizeObserver(update).observe(header);
      window.addEventListener("resize", update);
      window.addEventListener("load", update);
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
