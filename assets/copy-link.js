/* Salin tautan — tombol ringan "Salin tautan" di samping tombol baca/buka pada setiap kartu.
   Tanpa penyimpanan apa pun; hanya menyalin tautan sumber kartu ke papan klip. */
(function () {
  "use strict";
  if (window.__charlesskiddCopyLink) return;
  window.__charlesskiddCopyLink = true;

  var CARD_SEL = [
    "article.gy-card", "article.fb-card", "article.pk-card", ".ap-work",
    "article.xs-card", "article.pxs-card", "article.card",
    "#root article"
  ].join(",");
  var ACTION_BOX = ".gy-actions, .fb-cardactions, .pk-actions, .pk-cardactions, .ap-wactions, .xs-actions, .pxs-actions";
  var HAS_COPY_RE = /salin\s+tautan|tautan\s+tersalin|^\W*tersalin\W*$/i;
  var READ_RE = /^(▶\s*)?(baca|tonton|nonton|unduh|download)\b/i;
  var ACTION_RE = /^(▶\s*)?(baca|tonton|nonton|lihat|buka|cari|🔎|unduh|download|anilist|mangadex|dynasty|mangago|mangaupdates|novelupdates|myanimelist|mal\b|imdb|info|goodreads|sumber|kunjungi|trailer)/i;

  function clean(s) { return String(s || "").replace(/\s+/g, " ").trim(); }

  function isExternal(a) {
    if (!a || a.tagName !== "A") return false;
    if (!/^https?:/i.test(a.href || "")) return false;
    if (a.hostname === location.hostname) return false;
    if (/(^|\.)cursor\.com$/i.test(a.hostname)) return false;
    return true;
  }

  function collectCards(root) {
    var set = [], seen = new Set();
    function add(el) { if (el && !seen.has(el)) { seen.add(el); set.push(el); } }
    root.querySelectorAll(CARD_SEL).forEach(function (el) {
      if (el.matches("article.ap-card")) return;
      if (el.tagName === "ARTICLE" && el.parentElement && el.parentElement.closest("article")) return;
      if (el.matches(".ap-work") && el.parentElement && el.parentElement.closest(".ap-work")) return;
      add(el);
    });
    // Hub FF.net: baris peringkat "judul / oleh penulis"
    root.querySelectorAll('a[href*="fanfiction.net/s/"]').forEach(function (a) {
      if (a.closest("article")) return;
      var row = a.parentElement && a.parentElement.parentElement;
      if (row && row.children.length >= 2 && row.querySelector("a") === a) add(row);
    });
    // Hub AO3: kartu peringkat berupa <a> besar
    root.querySelectorAll('a[href*="archiveofourown.org"]').forEach(function (a) {
      if (a.closest("article")) return;
      if (a.children.length >= 2 && /oleh/i.test(a.textContent)) add(a);
    });
    return set;
  }

  function anchorsOf(card) {
    var anchors = [];
    if (card.tagName === "A") anchors.push(card);
    card.querySelectorAll("a[href]").forEach(function (a) { anchors.push(a); });
    return anchors;
  }

  // Kembalikan { url, anchor } — anchor = tombol aksi utama tempat tombol salin diletakkan di sebelahnya.
  function pick(card) {
    var ext = anchorsOf(card).filter(isExternal);
    if (!ext.length) return null;
    var read = ext.filter(function (a) { return READ_RE.test(clean(a.textContent)); });
    var pref = read.filter(function (a) { return /52shuku\.net$/i.test(a.hostname); })[0] || read[0];
    if (!pref) pref = ext.filter(function (a) { return /52shuku\.net$/i.test(a.hostname) && ACTION_RE.test(clean(a.textContent)); })[0];
    if (!pref) pref = ext.filter(function (a) { return ACTION_RE.test(clean(a.textContent)) && !/novelupdates\.com$/i.test(a.hostname); })[0];
    if (!pref) pref = ext.filter(function (a) { return ACTION_RE.test(clean(a.textContent)); })[0];
    if (!pref) pref = ext.filter(function (a) { return /52shuku\.net$/i.test(a.hostname); })[0];
    if (!pref && card.tagName === "A") pref = card;
    if (!pref) {
      // tautan judul (bukan label aksi)
      pref = ext.filter(function (a) { var t = clean(a.textContent); return t && !ACTION_RE.test(t) && t.length > 1; })[0] || ext[0];
    }
    var anchor = pref;
    if (card.tagName === "A") anchor = null;
    else if (!ACTION_RE.test(clean(pref.textContent))) {
      // pref adalah tautan judul: cari tombol aksi di kartu untuk penempatan
      var act = ext.filter(function (a) { return ACTION_RE.test(clean(a.textContent)); });
      anchor = act[0] || pref;
    }
    return { url: pref.href, anchor: anchor };
  }

  function hasNativeCopy(card) {
    var scope = [card];
    if (card.tagName === "A") {
      var n = card.nextElementSibling;
      if (n && !n.classList.contains("cl-copy") && !n.classList.contains("cl-wrap")) scope.push(n);
      var w = card.parentElement;
      if (w && w.classList.contains("cl-wrap")) scope.push(w);
    }
    for (var s = 0; s < scope.length; s++) {
      var els = scope[s].querySelectorAll("button, a, [role='button']");
      for (var i = 0; i < els.length; i++) {
        var b = els[i];
        if (b.classList.contains("cl-copy")) continue;
        if (HAS_COPY_RE.test(clean(b.textContent)) || HAS_COPY_RE.test(b.getAttribute("aria-label") || "") || HAS_COPY_RE.test(b.getAttribute("title") || "") && /salin/i.test(b.getAttribute("title") || "")) return true;
        if (b.classList.contains("gy-copy")) return true;
      }
    }
    return false;
  }

  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.cssText = "position:fixed;top:0;left:0;width:1px;height:1px;opacity:0;padding:0;border:0;";
    document.body.appendChild(ta);
    var ok = false;
    try {
      ta.focus();
      ta.select();
      ta.setSelectionRange(0, text.length);
      ok = document.execCommand("copy");
    } catch (e) { ok = false; }
    ta.remove();
    return ok;
  }

  function flash(btn, ok) {
    btn.textContent = ok ? "✓ Tersalin" : "Gagal menyalin";
    btn.classList.toggle("done", ok);
    clearTimeout(btn.__clT);
    btn.__clT = setTimeout(function () {
      btn.textContent = "Salin tautan";
      btn.classList.remove("done");
    }, 1500);
  }

  function copyUrl(url, btn) {
    if (navigator.clipboard && navigator.clipboard.writeText && window.isSecureContext !== false) {
      navigator.clipboard.writeText(url).then(function () { flash(btn, true); }, function () { flash(btn, fallbackCopy(url)); });
    } else flash(btn, fallbackCopy(url));
  }

  function makeBtn(card, url) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "cl-copy";
    b.textContent = "Salin tautan";
    b.setAttribute("aria-label", "Salin tautan");
    b.__clCard = card;
    b.__clUrl = url;
    b.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      var fresh = pick(card);
      copyUrl((fresh && fresh.url) || b.__clUrl, b);
    });
    return b;
  }

  function isTransparent(c) { return !c || c === "transparent" || /rgba\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*,\s*0\s*\)/.test(c); }

  // Samakan tampilan dengan tombol di sebelahnya (gaya garis/outline agar tidak bersaing dengan tombol utama).
  function styleBtn(b, ref) {
    if (!ref || !ref.isConnected) return;
    var cs = getComputedStyle(ref);
    var bg = cs.backgroundColor;
    var accent = isTransparent(bg) ? cs.color : bg;
    var st = b.style;
    st.fontFamily = cs.fontFamily;
    st.fontSize = cs.fontSize;
    st.fontWeight = cs.fontWeight;
    st.borderRadius = cs.borderRadius;
    st.paddingTop = cs.paddingTop; st.paddingBottom = cs.paddingBottom;
    st.paddingLeft = cs.paddingLeft; st.paddingRight = cs.paddingRight;
    st.minHeight = cs.minHeight !== "0px" ? cs.minHeight : "";
    st.lineHeight = cs.lineHeight;
    st.setProperty("--cl-accent", accent);
    st.setProperty("--cl-border", isTransparent(bg) ? (cs.borderTopColor || accent) : bg);
    b.__clStyled = ref;
  }

  function refFor(card, anchor) {
    if (anchor && anchor !== card) return anchor;
    var box = card.querySelector(ACTION_BOX);
    if (box) { var x = box.querySelector("a, button"); if (x) return x; }
    return card.querySelector("a[href], button");
  }

  function place(card, b, info) {
    if (card.tagName === "A") {
      // kartu berupa tautan: bungkus bersama tombol agar tombol tidak berada di dalam <a>
      b.classList.add("cl-after");
      card.insertAdjacentElement("afterend", b);
      return;
    }
    var box = card.querySelector(ACTION_BOX);
    if (box && card.contains(box)) {
      var owner = box.parentElement.closest("article, .ap-work");
      if (!owner || owner === card) { box.appendChild(b); return; }
    }
    var anchor = info.anchor;
    // Kartu hub yang hanya berupa judul-tautan (tanpa tombol baca): taruh di akhir isi kartu.
    if (anchor && anchor.isConnected && card.contains(anchor) && !ACTION_RE.test(clean(anchor.textContent)) && card.matches("article.card")) {
      var host = anchor.parentElement || card;
      b.classList.add("cl-block");
      anchor.insertAdjacentElement("afterend", b);
      return;
    }
    if (anchor && anchor.isConnected && card.contains(anchor)) {
      var par = anchor.parentElement;
      var pcs = getComputedStyle(par);
      var acs = getComputedStyle(anchor);
      if (pcs.display.indexOf("flex") >= 0 || pcs.display.indexOf("grid") >= 0) {
        anchor.insertAdjacentElement("afterend", b);
        if (pcs.display.indexOf("flex") >= 0) {
          if (pcs.flexWrap === "nowrap") par.classList.add("cl-wrapflex");
          if (pcs.justifyContent === "space-between" && anchor.getBoundingClientRect().left - par.getBoundingClientRect().left > par.getBoundingClientRect().width * 0.35) b.classList.add("cl-end");
        }
        return;
      }
      if (acs.display === "inline" || acs.display === "inline-block" || acs.display === "inline-flex") {
        b.classList.add("cl-inline");
        anchor.insertAdjacentElement("afterend", b);
        return;
      }
      // tombol aksi display:block di dalam wadah blok: jadikan sebaris
      anchor.classList.add("cl-ref-inline");
      b.classList.add("cl-inline");
      anchor.insertAdjacentElement("afterend", b);
      return;
    }
    card.appendChild(b);
  }

  function existingBtn(card) {
    if (card.__clBtn && card.__clBtn.isConnected && card.__clBtn.__clCard === card) return card.__clBtn;
    return null;
  }

  function attach(card) {
    if (card.querySelector && card.querySelector(".ra-actions")) {
      var old = card.__clBtn;
      if (old && old.isConnected) old.remove();
      card.__clBtn = null;
      return;
    }
    var info = pick(card);
    var btn = existingBtn(card);
    if (!info) { if (btn) btn.remove(); return; }
    if (hasNativeCopy(card)) { if (btn) btn.remove(); card.__clBtn = null; return; }
    if (btn) {
      btn.__clUrl = info.url;
      if (!btn.__clStyled || !btn.__clStyled.isConnected) styleBtn(btn, refFor(card, info.anchor));
      return;
    }
    btn = makeBtn(card, info.url);
    place(card, btn, info);
    styleBtn(btn, refFor(card, info.anchor));
    card.__clBtn = btn;
  }

  function scan() {
    if (!document.body) return;
    collectCards(document.body).forEach(function (c) { try { attach(c); } catch (e) { /* jangan ganggu halaman */ } });
  }

  function css() {
    var st = document.createElement("style");
    st.id = "cl-style";
    st.textContent = [
      ".cl-copy{--cl-accent:var(--p-primary);--cl-border:var(--p-primary);display:inline-flex;align-items:center;justify-content:center;gap:4px;box-sizing:border-box;border:1px solid var(--cl-border);background:transparent;color:var(--cl-accent);font:inherit;font-size:13px;font-weight:700;border-radius:12px;padding:8px 12px;min-height:36px;line-height:1.2;cursor:pointer;white-space:nowrap;flex:0 0 auto;max-width:100%;vertical-align:middle;text-decoration:none;-webkit-tap-highlight-color:transparent}",
      ".cl-copy.cl-inline{margin-left:6px;margin-top:4px}",
      ".cl-copy.cl-block{display:flex;width:max-content;margin-top:8px}",
      ".cl-wrapflex{flex-wrap:wrap !important}",
      ".cl-wrapflex>*{flex-shrink:0 !important}",
      ".cl-copy.cl-end{margin-left:auto}",
      "a .cl-copy{margin-top:8px}",
      ".cl-copy.cl-after{display:flex;width:max-content;margin:6px 0 10px 2px}",
      ".cl-ref-inline{display:inline-flex !important;vertical-align:middle}",
      ".cl-copy:active{transform:scale(.98)}",
      ".cl-copy.done{background:rgba(var(--p-shadow-rgb),0.12)}",
      ".cl-wrap{display:flex;flex-wrap:wrap;align-items:center;gap:6px}",
      ".cl-wrap>a{flex:1 1 240px;min-width:0}",
      ".cl-copy.cl-inwrap{align-self:center;margin:0 4px 6px 0}",
      "@media not all{.cl-copy{filter:brightness(1.25)}}"
    ].join("\n");
    (document.head || document.documentElement).appendChild(st);
  }

  var timer = null;
  function schedule() { clearTimeout(timer); timer = setTimeout(scan, 150); }

  function start() {
    css();
    scan();
    var obs = new MutationObserver(function (muts) {
      for (var i = 0; i < muts.length; i++) {
        var m = muts[i];
        var t = m.target;
        if (t && t.nodeType === 1 && t.closest && t.closest(".cl-copy")) continue;
        if (m.type === "childList") {
          var onlyOurs = true;
          var nodes = [].slice.call(m.addedNodes).concat([].slice.call(m.removedNodes));
          for (var j = 0; j < nodes.length; j++) {
            var n = nodes[j];
            if (!(n.nodeType === 1 && (n.classList.contains("cl-copy") || n.id === "cl-style"))) { onlyOurs = false; break; }
          }
          if (nodes.length && onlyOurs) continue;
        }
        schedule(); return;
      }
    });
    obs.observe(document.documentElement, { childList: true, subtree: true });
    // React dapat merender ulang setelah data dimuat
    window.addEventListener("load", schedule);
    setTimeout(scan, 800);
    setTimeout(scan, 2500);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();

  // Muat filter "Kecualikan Rak Favorit Baihe" untuk rak & peringkat (skrip itu sendiri melewati rak favorit, beranda, dan alat pencari).
  try {
    var self = document.currentScript;
    var src = self && self.src ? self.src : "";
    if (src && !document.getElementById("xf-loader")) {
      var lx = document.createElement("script");
      lx.id = "xf-loader";
      lx.src = src.replace(/copy-link\.js(?:[?#].*)?$/, "exclude-fav.js");
      lx.defer = true;
      (document.head || document.documentElement).appendChild(lx);
    }
  } catch (e) { /* jangan ganggu tombol salin */ }
})();
