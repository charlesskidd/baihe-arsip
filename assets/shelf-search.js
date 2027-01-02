
(function () {
  "use strict";
  if (window.__baiheCrossSearch) return;
  window.__baiheCrossSearch = true;

  var HUB_HOME = "1345b7ad-55fb-47af-8b72-28fe1fe61d56";
  var HUB_FAV = "26394dbe-f874-4f6d-a454-5fe48cea8ac6";
  var SKIP = { "e5329944-d1d2-452b-9dcd-458cc838e0db": 1 };

  var path = location.pathname;
  var file = path.split("/").pop() || "";
  var inPages = /\/pages\//.test(path);
  var pageId = "";
  if (!inPages || file === "" || file === "index.html") pageId = HUB_HOME;
  else pageId = file.replace(/\.html?$/i, "");
  if (SKIP[pageId]) return;

  var base = inPages && pageId !== HUB_HOME ? "../" : "./";
  if (pageId === HUB_HOME && inPages) base = "../";
  var pagePrefix = (pageId === HUB_HOME && !inPages) ? "./pages/" : (pageId === HUB_HOME ? "./pages/" : "./");
  if (pageId === HUB_HOME && !inPages) pagePrefix = "./pages/";
  if (pageId !== HUB_HOME) pagePrefix = "./";

  var mode = pageId === HUB_HOME ? "home" : pageId === HUB_FAV ? "favhub" : "shelf";

  var indexPromise = null;
  var synPromise = null;
  var INDEX = null;
  var panel = null;
  var lastQuery = null;
  var translatedFrom = "";
  var showAllCollection = false;
  var limit = 60;
  var renderToken = 0;

  function normText(s) {
    return String(s || "").toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "");
  }

  function looksLikeUrl(q) {
    var s = String(q || "").trim();
    return /52shuku/i.test(s) || /^https?:\/\//i.test(s) || /\.html?(\?|#|$)/i.test(s) || /^gl\//i.test(s);
  }

  function slugOf(u) {
    if (!u) return "";
    var s = String(u).trim().split("#")[0].split("?")[0];
    s = s.replace(/^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//, "");
    s = s.replace(/^(?:www\.|m\.)/i, "");
    var low = s.toLowerCase();
    var at = low.indexOf("52shuku.net/");
    if (at >= 0) s = s.slice(at + "52shuku.net/".length);
    else if (/^gl\//i.test(s)) s = s;
    else if (/^[a-z0-9]+(?:_\d+)?\.html?$/i.test(s)) s = "bare/" + s;
    else return "";
    s = s.replace(/^\/+|\/+$/g, "");
    s = s.replace(/\.html?$/i, "");
    s = s.replace(/_\d+$/, "");
    return s;
  }

  function loadGz(url) {
    return fetch(url, { cache: "force-cache" }).then(function (r) {
      if (!r.ok) throw new Error("gagal memuat " + url);
      return r.arrayBuffer();
    }).then(function (buf) {
      var bytes = new Uint8Array(buf);
      if (bytes.length >= 2 && bytes[0] === 0x1f && bytes[1] === 0x8b) {
        var stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"));
        return new Response(stream).text();
      }
      return new TextDecoder("utf-8").decode(bytes);
    }).then(function (t) { return JSON.parse(t); });
  }

  function prepare(data) {
    var shelves = data.shelves || [];
    var books = data.books || [];
    var bySlug = new Map();
    var bySlugLow = new Map();
    books.forEach(function (b, i) {
      b._i = i;
      var slugs = [];
      if (b.s) slugs.push(b.s);
      if (b.s2) slugs = slugs.concat(b.s2);
      b._slugs = slugs;
      slugs.forEach(function (s) {
        if (!bySlug.has(s)) bySlug.set(s, []);
        bySlug.get(s).push(b);
        var l = s.toLowerCase();
        if (!bySlugLow.has(l)) bySlugLow.set(l, []);
        bySlugLow.get(l).push(b);
      });
      var hay = [b.t, b.o, b.a, b.g].concat(b.alt || []).join(" ");
      b._hay = normText(hay);
      b._title = normText([b.t].concat(b.alt || []).join(" "));
      b._author = normText(b.a);
    });
    return { shelves: shelves, books: books, bySlug: bySlug, bySlugLow: bySlugLow, synFallback: data.synFallback || {}, shelfById: {} };
  }

  function ensureIndex() {
    if (!indexPromise) {
      indexPromise = loadGz(base + "data/search-index.json.gz").then(function (d) {
        INDEX = prepare(d);
        INDEX.shelves.forEach(function (s, i) { INDEX.shelfById[s[0]] = i; });
        return INDEX;
      });
    }
    return indexPromise;
  }

  function ensureSyn() {
    if (!synPromise) {
      synPromise = loadGz(base + "data/synopses.json.gz").then(function (d) {
        return d.byId || {};
      }).catch(function () { return {}; });
    }
    return synPromise;
  }

  function shelfMeta(si) {
    var s = INDEX.shelves[si];
    return { id: s[0], name: s[1], kind: s[2] };
  }

  function inShelf(b, si) {
    return b.sh.some(function (x) { return x[0] === si; });
  }

  function searchBooks(q, scopeFav) {
    var raw = String(q || "").trim();
    if (!raw) return { url: false, hits: [] };
    if (looksLikeUrl(raw)) {
      var slug = slugOf(raw);
      var hits = [];
      if (slug) {
        hits = INDEX.bySlug.get(slug) || [];
        if (!hits.length) hits = INDEX.bySlugLow.get(slug.toLowerCase()) || [];
        if (!hits.length && slug.indexOf("bare/") === 0) {
          var tail = "/" + slug.slice(5).toLowerCase();
          var seen = [];
          INDEX.books.forEach(function (b) {
            var ss = b._slugs || [];
            for (var k = 0; k < ss.length; k++) {
              var sl = String(ss[k]).toLowerCase();
              if (sl === tail.slice(1) || sl.slice(-tail.length) === tail) { seen.push(b); break; }
            }
          });
          hits = seen;
        }
      }
      if (!hits.length) {
        var low = raw.toLowerCase();
        hits = INDEX.books.filter(function (b) {
          return (b.x || []).some(function (u) { return u.toLowerCase() === low; }) || (b.u && b.u.toLowerCase() === low);
        });
      }
      if (scopeFav) hits = hits.filter(function (b) { return b.fav; });
      return { url: true, slug: slug, hits: hits.slice() };
    }
    var nq = normText(raw);
    if (nq.length < 1) return { url: false, hits: [] };
    var words = nq.split(/\s+/).filter(Boolean);
    var hits = [];
    INDEX.books.forEach(function (b) {
      if (scopeFav && !b.fav) return;
      var ok = words.every(function (w) { return b._hay.indexOf(w) >= 0; });
      if (!ok) return;
      var score = 0;
      if (b._title === nq) score += 100;
      else if (b._title.indexOf(nq) === 0) score += 60;
      else if (b._title.indexOf(nq) >= 0) score += 40;
      if (b._author.indexOf(nq) >= 0) score += 20;
      if (b.fav) score += 2;
      hits.push({ b: b, score: score });
    });
    hits.sort(function (a, c) { return c.score - a.score || a.b.t.localeCompare(c.b.t, "id"); });
    return { url: false, hits: hits.map(function (x) { return x.b; }) };
  }

  function matchingShelves(q) {
    var nq = normText(q);
    if (!nq || looksLikeUrl(q)) return [];
    return INDEX.shelves.map(function (s, i) { return { i: i, id: s[0], name: s[1] }; }).filter(function (s) {
      return normText(s.name).indexOf(nq) >= 0;
    });
  }

  function shelfHref(id) {
    return pagePrefix + id + ".html";
  }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function origLine(o) {
    if (!o) return "";
    return o;
  }

  function pillLabel(si, badge) {
    var m = shelfMeta(si);
    var label = m.name;
    if (badge) label += " · " + badge;
    return label;
  }

  function pagePillLabel(info) {
    var s = info == null ? "" : String(info);
    var m = s.match(/(\d[\d.]*)\s*halaman/i);
    if (m) return m[1] + " halaman";
    m = s.match(/(\d[\d.]*)\s*(?:bab|chapters?)\b/i);
    if (m) return m[1] + " bab";
    m = s.match(/\bchapters?\s*\(\s*(\d[\d.]*)\s*\)/i);
    if (m) return m[1] + " bab";
    return "";
  }
  function infoWithoutLength(info) {
    if (info == null || typeof info !== "string") return info;
    return info.replace(/^\s*\d[\d.]*\s*halaman\s*(?:\u00B7\s*)?/i, "");
  }
  function cardHtml(b, opts) {
    opts = opts || {};
    var shelves = b.sh.slice();
    if (opts.favOnlyShelves) shelves = shelves.filter(function (x) { return shelfMeta(x[0]).kind === "fav"; });
    if (opts.currentSi != null && opts.onlyOthers) shelves = shelves.filter(function (x) { return x[0] !== opts.currentSi; });
    var here = opts.currentSi != null && inShelf(b, opts.currentSi);
    var pills = shelves.map(function (x) {
      var m = shelfMeta(x[0]);
      var cls = "xs-pill" + (m.kind === "fav" ? " fav" : "");
      return '<a class="' + cls + '" href="' + esc(shelfHref(m.id)) + '">' + esc(pillLabel(x[0], x[1])) + " →</a>";
    }).join("");
    var favBadge = b.fav ? '<span class="xs-badge">Favorit #' + esc(b.fav) + "</span>" : "";
    var hereBadge = here ? '<span class="xs-badge here">Ditemukan di rak ini</span>' : "";
    var read = b.u ? '<a class="xs-read" href="' + esc(b.u) + '" target="_blank" rel="noopener">' + (/jjwxc\.net/i.test(String(b.u)) ? "Baca di JJWXC" : (/52shuku\.net/i.test(String(b.u)) ? "Baca di 52shuku" : "Baca")) + '</a>' : ((b.x && b.x[0]) ? '<a class="xs-read" href="' + esc(b.x[0]) + '" target="_blank" rel="noopener">' + (/jjwxc\.net/i.test(String(b.x[0])) ? "Baca di JJWXC" : (/52shuku\.net/i.test(String(b.x[0])) ? "Baca di 52shuku" : "Baca")) + '</a>' : "");
    var pageLabel = pagePillLabel(b.info);
    var meta = [b.g, infoWithoutLength(b.info)].filter(Boolean).join(" · ");
    return '<article class="xs-card" data-id="' + esc(b.id) + '">' +
      '<div class="xs-badges">' + favBadge + hereBadge + "</div>" +
      '<div class="xs-top"><h3 class="xs-title">' + esc(b.t) + "</h3>" + (pageLabel ? '<span class="xs-pages">' + esc(pageLabel) + "</span>" : "") + "</div>" +
      (b.o ? '<div class="xs-orig">' + esc(origLine(b.o)) + "</div>" : "") +
      (b.a ? '<div class="xs-author">Penulis: <b>' + esc(b.a) + "</b></div>" : "") +
      (meta ? '<div class="xs-meta">' + esc(meta) + "</div>" : "") +
      (pills ? '<div class="xs-where"><span class="xs-where-label">Ada di rak:</span><div class="xs-pills">' + pills + "</div></div>" : "") +
      '<div class="xs-actions">' + read +
      '<button type="button" class="xs-synbtn" data-syn="' + esc(b.id) + '">Lihat sinopsis</button></div>' +
      '<div class="xs-syn" hidden></div>' +
      "</article>";
  }

  function ensurePanel() {
    if (panel && document.body.contains(panel)) return panel;
    panel = document.getElementById("xs-panel");
    if (!panel) {
      panel = document.createElement("section");
      panel.id = "xs-panel";
      panel.className = "xs-panel";
      panel.hidden = true;
    }
    placePanel();
    return panel;
  }

  function placePanel() {
    if (!panel) return;
    var search = document.querySelector("#root .gy-search");
    if (search && search.parentNode) {
      if (panel.previousElementSibling !== search) search.parentNode.insertBefore(panel, search.nextSibling);
      return;
    }
    var root = document.getElementById("root");
    if (root && root.parentNode && panel.previousElementSibling !== root) root.parentNode.insertBefore(panel, root.nextSibling);
    else if (!panel.parentNode) document.body.appendChild(panel);
  }

  function setNativeHidden(hide) {
    document.body.classList.toggle("xs-hide-native", !!hide);
  }

  function bindPanel() {
    panel.onclick = function (ev) {
      var btn = ev.target.closest && ev.target.closest("[data-syn]");
      if (btn) {
        var card = btn.closest(".xs-card");
        var box = card.querySelector(".xs-syn");
        if (!box.hidden) {
          box.hidden = true;
          btn.textContent = "Lihat sinopsis";
          return;
        }
        btn.textContent = "Memuat sinopsis…";
        var id = btn.getAttribute("data-syn");
        Promise.all([ensureSyn(), ensureIndex()]).then(function (pair) {
          var syns = pair[0];
          var text = syns[id] || INDEX.synFallback[id] || "Sinopsis belum tersedia.";
          box.textContent = text;
          box.hidden = false;
          btn.textContent = "Sembunyikan sinopsis";
        });
        return;
      }
      var more = ev.target.closest && ev.target.closest("[data-more]");
      if (more) {
        limit += 60;
        render(lastQuery, true);
        return;
      }
      var all = ev.target.closest && ev.target.closest("[data-all]");
      if (all) {
        showAllCollection = !showAllCollection;
        limit = 60;
        render(lastQuery, true);
      }
    };
  }

  function currentShelfIndex() {
    if (!INDEX || mode !== "shelf") return null;
    var si = INDEX.shelfById[pageId];
    return si == null ? null : si;
  }

  function render(q, keepLimit) {
    var token = ++renderToken;
    q = String(q || "");
    if (!keepLimit) limit = 60;
    lastQuery = q;
    var trimmed = q.trim();
    ensurePanel();
    if (!trimmed) {
      panel.hidden = true;
      panel.innerHTML = "";
      setNativeHidden(false);
      return;
    }
    ensureIndex().then(function () {
      if (token !== renderToken) return;
      placePanel();
      var si = currentShelfIndex();
      if (mode === "shelf" && si == null) {
        panel.hidden = true;
        return;
      }
      var html = "";
      if (mode === "home") {
        var res = searchBooks(trimmed, false);
        var shelves = matchingShelves(trimmed);
        if (!res.hits.length && !shelves.length) {
          html = '<div class="xs-head"><h2>Novel Ditemukan di Koleksi</h2></div><p class="xs-empty">Tidak ada novel yang cocok dengan pencarian ini di seluruh Koleksi Baihe.</p>';
          setNativeHidden(true);
        } else {
          setNativeHidden(true);
          html += '<div class="xs-head"><h2>Novel Ditemukan di Koleksi</h2><span>' + res.hits.length + " novel</span></div>";
          if (res.url && res.hits.length === 1) html += '<p class="xs-note">Tautan dikenali sebagai halaman novel ini.</p>';
          html += res.hits.slice(0, limit).map(function (b) { return cardHtml(b, {}); }).join("");
          if (res.hits.length > limit) html += '<button type="button" class="xs-more" data-more="1">Muat lebih banyak (tersisa ' + (res.hits.length - limit) + ' novel)</button>';
          if (shelves.length) {
            html += '<div class="xs-head sub"><h2>Rak yang cocok</h2></div><div class="xs-pills">' + shelves.map(function (s) {
              return '<a class="xs-pill" href="' + esc(shelfHref(s.id)) + '">' + esc(s.name) + " →</a>";
            }).join("") + "</div>";
          }
        }
      } else if (mode === "favhub") {
        var favRes = searchBooks(trimmed, !showAllCollection);
        var favHits = favRes.hits;
        html += '<div class="xs-head"><h2>' + (showAllCollection ? "Hasil di seluruh Koleksi Baihe" : "Ditemukan di Rak Favorit") + "</h2><span>" + favHits.length + " novel</span></div>";
        if (!favHits.length) {
          html += '<p class="xs-empty">' + (showAllCollection ? "Tidak ada novel yang cocok di seluruh koleksi." : "Tidak ditemukan di 5 Rak Favorit.") + "</p>";
        } else {
          html += favHits.slice(0, limit).map(function (b) { return cardHtml(b, { favOnlyShelves: !showAllCollection }); }).join("");
          if (favHits.length > limit) html += '<button type="button" class="xs-more" data-more="1">Muat lebih banyak (tersisa ' + (favHits.length - limit) + ' novel)</button>';
        }
        html += '<button type="button" class="xs-toggle" data-all="1">' + (showAllCollection ? "Kembali ke pencarian Rak Favorit saja" : "Cari juga di seluruh Koleksi Baihe") + "</button>";
        setNativeHidden(true);
      } else {
        var all = searchBooks(trimmed, false);
        var hits = all.hits;
        var hereHits = hits.filter(function (b) { return inShelf(b, si); });
        var otherHits = hits.filter(function (b) { return b.sh.some(function (x) { return x[0] !== si; }); });
        var shelfKind = shelfMeta(si).kind;
        if (shelfKind === "fav") {
          otherHits.sort(function (a, b) {
            var af = a.sh.some(function (x) { return x[0] !== si && shelfMeta(x[0]).kind === "fav"; }) ? 0 : 1;
            var bf = b.sh.some(function (x) { return x[0] !== si && shelfMeta(x[0]).kind === "fav"; }) ? 0 : 1;
            return af - bf;
          });
        }
        if (all.url && hereHits.length) {
          html += '<div class="xs-head"><h2>Ditemukan di rak ini</h2></div>';
          html += hereHits.slice(0, 5).map(function (b) { return cardHtml(b, { currentSi: si }); }).join("");
        }
        if (otherHits.length) {
          var favOthers = otherHits.filter(function (b) { return b.sh.some(function (x) { return x[0] !== si && shelfMeta(x[0]).kind === "fav"; }); });
          var title = "Ditemukan di rak lain (" + otherHits.length + " novel)";
          if (shelfKind === "fav" && favOthers.length) title = "Ditemukan di rak lain (" + otherHits.length + " novel)";
          html += '<div class="xs-head"><h2>' + esc(title) + "</h2></div>";
          html += otherHits.slice(0, limit).map(function (b) { return cardHtml(b, { currentSi: si }); }).join("");
          if (otherHits.length > limit) html += '<button type="button" class="xs-more" data-more="1">Muat lebih banyak (tersisa ' + (otherHits.length - limit) + ' novel)</button>';
        } else if (!(all.url && hereHits.length) && hits.length && hereHits.length === hits.length) {
          html = "";
        } else if (!hits.length && (all.url || normText(trimmed).length >= 1)) {
          html = '<div class="xs-head"><h2>Pencarian lintas rak</h2></div><p class="xs-empty">Tidak ditemukan di rak ini maupun rak lain.</p>';
        }
        setNativeHidden(false);
      }
      if (!html) {
        panel.hidden = true;
        panel.innerHTML = "";
      } else {
        panel.innerHTML = html;
        panel.hidden = false;
      }
    }).catch(function (err) {
      panel.hidden = false;
      panel.innerHTML = '<p class="xs-empty">Indeks pencarian belum bisa dimuat. Coba muat ulang halaman.</p>';
    });
  }

  function setReactValue(input, value) {
    var setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set;
    setter.call(input, value);
    input.dispatchEvent(new Event("input", { bubbles: true }));
  }

  function maybeTranslate(input, q) {
    if (mode !== "shelf" || !looksLikeUrl(q)) return;
    ensureIndex().then(function () {
      var si = currentShelfIndex();
      if (si == null) return;
      if (input.value.trim() !== q.trim()) return;
      var res = searchBooks(q, false);
      var here = res.hits.filter(function (b) { return inShelf(b, si); });
      if (here.length === 1 && here[0].t) {
        translatedFrom = q;
        setReactValue(input, here[0].t);
        render(here[0].t);
      }
    });
  }

  function findInput() {
    return document.querySelector("#root input.gy-input");
  }

  function tunePlaceholder(input) {
    if (!input) return;
    var ph = "";
    if (mode === "favhub") ph = "Cari di semua 5 Rak Favorit (tautan 52shuku, judul, atau penulis)...";
    else if (mode === "home") ph = "Cari tautan 52shuku, judul, penulis, atau rak…";
    else if (mode === "shelf" && currentShelfIndex() !== null) ph = "Cari tautan 52shuku, judul, atau penulis…";
    else if (mode === "shelf" && INDEX) ph = "";
    if (ph && input.placeholder !== ph) input.placeholder = ph;
  }

  function onQuery(input) {
    var q = input.value;
    if (translatedFrom && q !== translatedFrom) {
      // user edited after translation; continue normally
    }
    render(q);
    maybeTranslate(input, q);
  }

  function hook() {
    var input = findInput();
    if (!input) return;
    if (input.dataset.xsHooked === "1") {
      tunePlaceholder(input);
      return;
    }
    if (mode === "shelf") {
      ensureIndex().then(function () {
        if (currentShelfIndex() == null) return;
        input.dataset.xsHooked = "1";
        tunePlaceholder(input);
        input.addEventListener("input", function () { onQuery(input); });
        input.addEventListener("search", function () { onQuery(input); });
        if (input.value) onQuery(input);
      });
      return;
    }
    input.dataset.xsHooked = "1";
    tunePlaceholder(input);
    input.addEventListener("input", function () { showAllCollection = false; onQuery(input); });
    input.addEventListener("search", function () { onQuery(input); });
    if (input.value) onQuery(input);
  }

  function injectCss() {
    if (document.getElementById("xs-style")) return;
    var st = document.createElement("style");
    st.id = "xs-style";
    st.textContent = [
      ".xs-panel{max-width:760px;margin:0 auto 14px;padding:0 14px;box-sizing:border-box;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'Noto Sans',sans-serif;color:var(--p-text)}",
      "#root .xs-panel{max-width:none;margin:4px 0 14px;padding:0}",
      ".xs-head{display:flex;align-items:baseline;justify-content:space-between;gap:8px;margin:8px 2px 8px}",
      ".xs-head h2{margin:0;font-size:16px;font-weight:900;color:var(--p-text);min-width:0;overflow-wrap:anywhere}",
      ".xs-head span{font-size:12.5px;color:var(--p-muted);font-weight:700}",
      ".xs-note,.xs-empty{margin:0 2px 10px;font-size:13.5px;line-height:1.5;color:var(--p-muted)}",
      ".xs-card{border:1px solid var(--p-border);border-left:5px solid var(--p-primary);border-radius:16px;background:var(--p-surface);padding:12px 12px 10px;margin:0 0 10px;box-shadow:0 2px 10px rgba(var(--p-shadow-rgb),0.06)}",
      ".xs-badges{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:6px}",
      ".xs-badges:empty{display:none}",
      ".xs-badge{font-size:11.5px;font-weight:800;border-radius:999px;padding:3px 9px;color:var(--p-primary);background:var(--p-tint)}",
      ".xs-badge.here{color:var(--p-primary);background:var(--p-tint)}",
      ".xs-top{display:flex;align-items:flex-start;gap:10px}",
      ".xs-top .xs-title{flex:1;min-width:0;margin-top:0!important}",
      ".xs-pages{flex:none;flex-shrink:0;align-self:flex-start;font-size:12.5px;font-weight:900;color:var(--p-on-primary);background:var(--p-primary);border-radius:999px;padding:5px 10px;white-space:nowrap;line-height:1.3}",
      ".xs-title{margin:0;font-size:16.5px;line-height:1.3;font-weight:800;color:var(--p-text);word-break:normal;overflow-wrap:break-word}",
      ".xs-orig{margin-top:2px;font-size:12.5px;color:var(--p-muted);line-height:1.4;word-break:break-word}",
      ".xs-author{margin-top:4px;font-size:13px;color:var(--p-muted)}",
      ".xs-author b{color:var(--p-text)}",
      ".xs-meta{margin-top:3px;font-size:12.5px;color:var(--p-muted);line-height:1.45}",
      ".xs-where{margin-top:8px}",
      ".xs-where-label{display:block;font-size:11.5px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;color:var(--p-muted);margin-bottom:5px}",
      ".xs-pills{display:flex;flex-wrap:wrap;gap:6px}",
      ".xs-pill{display:inline-flex;align-items:center;max-width:100%;border:1px solid var(--p-border);background:var(--p-surface);color:var(--p-primary);text-decoration:none;font-size:12.5px;font-weight:800;border-radius:999px;padding:6px 10px;line-height:1.3}",
      ".xs-pill.fav{background:var(--p-tint);border-color:var(--p-border)}",
      ".xs-actions{display:flex;flex-wrap:wrap;gap:6px;margin-top:9px}",
      ".xs-read,.xs-synbtn,.xs-more,.xs-toggle{display:inline-flex;align-items:center;justify-content:center;border-radius:12px;font:inherit;font-size:13px;font-weight:800;padding:8px 11px;min-height:36px;cursor:pointer;text-decoration:none}",
      ".xs-read{background:var(--p-primary);border:1px solid var(--p-primary);color:var(--p-on-primary)}",
      ".xs-synbtn,.xs-more,.xs-toggle{background:var(--p-surface);border:1px solid var(--p-border);color:var(--p-primary)}",
      ".xs-more,.xs-toggle{width:100%;margin-top:4px}",
      ".xs-syn{margin:8px 0 0;font-size:14px;line-height:1.6;color:var(--p-text);white-space:pre-wrap}",
      "body.xs-hide-native #root .gy-wrap > .gy-empty, body.xs-hide-native #root .gy-wrap > section.gy-sec, body.xs-hide-native #root .gy-search > .gy-count{display:none !important}",
      "@media not all{.xs-panel{color:var(--p-on-primary)}.xs-card{background:var(--p-primary);border-color:var(--p-primary)}.xs-title,.xs-head h2{color:var(--p-primary)}.xs-orig,.xs-meta,.xs-note,.xs-empty,.xs-head span{color:var(--p-muted)}.xs-author{color:var(--p-muted)}.xs-author b{color:var(--p-on-primary)}.xs-pill{background:var(--p-primary);color:var(--p-primary);border-color:var(--p-primary)}.xs-synbtn,.xs-more,.xs-toggle{background:var(--p-primary)}}"
    ].join("\n");
    document.head.appendChild(st);
  }

  function start() {
    injectCss();
    ensurePanel();
    bindPanel();
    hook();
    var obs = new MutationObserver(function () {
      hook();
      if (panel) placePanel();
      var input = findInput();
      if (input) tunePlaceholder(input);
    });
    obs.observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
