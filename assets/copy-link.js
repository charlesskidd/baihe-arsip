(function () {
  function copyText(text, btn) {
    function done() {
      var old = btn.getAttribute("data-label") || "Salin Tautan";
      btn.textContent = "✓ Tersalin";
      setTimeout(function () { btn.textContent = old; }, 1400);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(function () { fallback(text, done); });
    } else {
      fallback(text, done);
    }
  }
  function fallback(text, done) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(ta);
    done();
  }
  function enhance() {
    var links = document.querySelectorAll('a[href*="52shuku.net"]');
    for (var i = 0; i < links.length; i++) {
      var a = links[i];
      var label = (a.textContent || "").replace(/\s+/g, " ").trim();
      if (label.indexOf("Baca di 52shuku") !== 0) continue;
      var next = a.nextElementSibling;
      if (next && next.classList && next.classList.contains("gy-copy-added")) continue;
      if (next && (next.textContent || "").indexOf("Salin Tautan") !== -1) continue;
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = (a.className ? a.className + " " : "") + "gy-copy gy-copy-added";
      btn.textContent = "Salin Tautan";
      btn.setAttribute("data-label", "Salin Tautan");
      btn.setAttribute("aria-label", "Salin tautan");
      btn.setAttribute("title", a.href);
      btn.addEventListener("click", function (ev) {
        ev.preventDefault();
        ev.stopPropagation();
        var b = ev.currentTarget;
        var href = b.getAttribute("title") || "";
        copyText(href, b);
      });
      a.insertAdjacentElement("afterend", btn);
    }
  }
  var obs = new MutationObserver(function () { enhance(); });
  function start() {
    enhance();
    obs.observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
