globalThis.__cursorCanvasSourceAnchors={"sourceFile":"rekomendasi-baca-hari-ini.canvas.tsx"};

const HOME = "../index.html";
const STORE_KEY = "baihe-rekomendasi-baca-hari-ini-v1";
const AVOID_KEY = "baihe-rekomendasi-baca-hari-ini-hindari-v1";
const PICK = 50;
const AVOID_CHIPS = ["Transmigrasi", "Cepat Lewat", "Kiamat", "ABO", "Horor & Supranatural", "Tragedi", "Balas Dendam", "Sistem", "Hubungan Terlarang", "Perbedaan Usia"];
const STATUS_TABS = [
  { id: "hide", label: "Sembunyikan Sudah Baca & Skip" },
  { id: "all", label: "Semua" },
  { id: "wishlist", label: "Ingin baca" },
  { id: "read", label: "Sudah baca" },
  { id: "skip", label: "Skip" }
];

const CSS_TEMPLATE = `
.gy-root{--bg:#ffffff;--ink:#1f2933;--card:#ffffff;--hero1:#fdeaf1;--hero2:#ffffff;--hero3:#fff1f6;--heroB:#f3c6d8;--kick:#c2255c;--title:#5a2340;--sub:#4b5a63;--statB:#f0dde6;--accent:#b0446f;--muted:#5b6b73;--sbB:#f0cddd;--sbBg:#fffafb;--clearBg:#fbeaf1;--toolB:#ecd9e2;--secB:#eee1e7;--chipBg:#ffffff;--chipInk:#5b4a53;--chipOn:#b0446f;--soft:#fdf6f9;--line:#f1e4ea;--foot:#8a979c;--teal:#0f7f78;--tealBg:#e6f6f3;--amber:#9a5b12;--amberBg:#fdf1df;--rose:#b0446f;--roseBg:#fbeaf1;--shadow:rgba(90,35,64,0.06);background:var(--bg);color:var(--ink);min-height:100vh;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Noto Sans",sans-serif;-webkit-text-size-adjust:100%}
.gy-root.gy-dark{--bg:BG;--ink:INK;--card:CARD;--hero1:color-mix(in srgb,#e0457b 24%,BG);--hero2:BG;--hero3:color-mix(in srgb,#c2557f 14%,BG);--heroB:color-mix(in srgb,#c2557f 38%,BG);--kick:#f7a8c4;--title:color-mix(in srgb,#f6c6d8 80%,INK);--sub:SUB;--statB:BORDER;--accent:#f09bbb;--muted:SUB;--sbB:color-mix(in srgb,#c2557f 42%,BG);--sbBg:SUBTLE;--clearBg:color-mix(in srgb,#c2557f 20%,BG);--toolB:BORDER;--secB:BORDER;--chipBg:SUBTLE;--chipInk:SUB;--chipOn:#c2557f;--soft:SUBTLE;--line:BORDER;--foot:SUB;--teal:#4fd1c5;--tealBg:color-mix(in srgb,#0f9d94 20%,BG);--amber:#e8a35c;--amberBg:color-mix(in srgb,#d69a2d 18%,BG);--rose:#f09bbb;--roseBg:color-mix(in srgb,#c2557f 20%,BG);--shadow:rgba(0,0,0,0.3)}
.gy-wrap{max-width:760px;margin:0 auto;padding:16px 14px 48px}
.gy-hero{border-radius:20px;padding:22px 20px 20px;background:linear-gradient(135deg,var(--hero1) 0%,var(--hero2) 55%,var(--hero3) 100%);border:1px solid var(--heroB);box-shadow:0 6px 20px rgba(194,85,127,0.08)}
.gy-kicker{font-size:12px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:var(--kick)}
.gy-title{margin:4px 0 6px;font-size:27px;line-height:1.18;font-weight:900;color:var(--title)}
.gy-sub{margin:0;font-size:14.5px;line-height:1.55;color:var(--sub)}
.gy-stats{display:flex;gap:8px;margin-top:14px;flex-wrap:wrap}
.gy-stat{flex:1 1 100px;background:var(--card);border:1px solid var(--statB);border-radius:14px;padding:10px 12px}
.gy-stat b{display:block;font-size:22px;font-weight:900;color:var(--accent)}
.gy-stat span{font-size:12.5px;color:var(--muted)}
.gy-hero-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}
.gy-refresh{display:inline-flex;align-items:center;justify-content:center;gap:6px;border:0;background:linear-gradient(135deg,#e0457b,#b0446f);color:#ffffff;font:inherit;font-size:14px;font-weight:800;border-radius:14px;padding:11px 16px;cursor:pointer;box-shadow:0 4px 12px rgba(176,68,111,0.22)}
.gy-refresh:active{transform:scale(0.98)}
.gy-back{display:inline-flex;align-items:center;gap:6px;margin:12px 2px 0;font-size:13.5px;font-weight:700;color:var(--accent);text-decoration:none}
.gy-search{position:sticky;top:0;z-index:5;background:var(--bg);padding:12px 0 8px;margin-top:6px}
.gy-searchbox{display:flex;align-items:center;gap:8px;border:2px solid var(--sbB);border-radius:16px;padding:0 6px 0 14px;background:var(--sbBg);box-shadow:0 3px 12px rgba(194,85,127,0.07)}
.gy-searchbox:focus-within{border-color:#c2557f}
.gy-ico{font-size:17px;line-height:1;color:var(--kick)}
.gy-input{flex:1;border:0;outline:0;background:transparent;font-size:15.5px;padding:13px 0;color:var(--ink);min-width:0}
.gy-input::-webkit-search-cancel-button{display:none}
.gy-clear{border:0;background:var(--clearBg);color:var(--accent);font-weight:800;font-size:13px;border-radius:12px;padding:9px 12px;cursor:pointer}
.gy-filters{display:flex;flex-direction:column;gap:8px;margin:4px 0 10px}
.gy-frow{display:flex;align-items:flex-start;gap:8px}
.gy-flabel{flex:none;width:64px;padding-top:8px;font-size:11.5px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}
.gy-chips{display:flex;gap:6px;flex-wrap:wrap;padding:2px 0 4px}
.gy-chip{flex:none;border:1px solid var(--toolB);background:var(--chipBg);color:var(--chipInk);font:inherit;font-size:13px;font-weight:700;border-radius:999px;padding:7px 12px;cursor:pointer;white-space:nowrap}
.gy-chip.on{background:var(--chipOn);border-color:var(--chipOn);color:#ffffff}
.gy-chip.gy-toggle.on{background:#0f7f78;border-color:#0f7f78;color:#ffffff}
.gy-select{flex:1;min-width:0;border:1px solid var(--toolB);background:var(--chipBg);color:var(--ink);font:inherit;font-size:14px;font-weight:700;border-radius:12px;padding:9px 10px}
.gy-count{margin:2px 2px 10px;font-size:13px;color:var(--muted)}
.gy-grid{display:grid;grid-template-columns:1fr;gap:12px}
@media (min-width:680px){.gy-grid{grid-template-columns:1fr 1fr}}
.gy-card{border:1px solid var(--secB);border-left:5px solid var(--acc);border-radius:18px;background:var(--card);padding:14px 14px 12px;box-shadow:0 2px 10px var(--shadow);display:flex;flex-direction:column;gap:8px}
.gy-card.gy-top3{border-color:#f3c6d8}
.gy-top{display:flex;align-items:flex-start;gap:8px}
.gy-rank{flex:none;min-width:34px;height:30px;padding:0 6px;border-radius:9px;display:flex;align-items:center;justify-content:center;font-size:12.5px;font-weight:900;color:#b0245a;background:#fdeaf1;border:1px solid #f3c6d8}
.gy-rank.top{color:#ffffff;background:linear-gradient(135deg,#e0457b,#b0245a);border-color:#b0245a}
.gy-root.gy-dark .gy-rank{color:#f7a8c4;background:color-mix(in srgb,#c2557f 22%,BG);border-color:color-mix(in srgb,#c2557f 42%,BG)}
.gy-root.gy-dark .gy-rank.top{color:#ffffff;background:linear-gradient(135deg,#d6336c,#a61e4d);border-color:#d6336c}
.gy-h{flex:1;min-width:0}
.gy-t{margin:0;font-size:16.5px;font-weight:800;line-height:1.3;color:var(--title);overflow-wrap:break-word}
.gy-o{margin-top:2px;font-size:12.5px;color:var(--muted);line-height:1.4;word-break:break-word}
.gy-pages{flex-shrink:0;white-space:nowrap;font-size:12.5px;font-weight:900;color:#ffffff;background:#0f7a70;border-radius:999px;padding:5px 10px;line-height:1.3}
.gy-pages.none{color:var(--muted);background:var(--soft);border:1px solid var(--line);font-weight:700;white-space:normal;max-width:110px;text-align:center}
.gy-root.gy-dark .gy-pages{background:#0f8a7a}
.gy-a{font-size:13px;color:var(--sub)}
.gy-a b{font-weight:700;color:var(--ink)}
.gy-badges{display:flex;flex-wrap:wrap;gap:6px}
.gy-b{font-size:11.5px;font-weight:800;border-radius:999px;padding:3px 9px;line-height:1.4}
.gy-b-done{color:var(--teal);background:var(--tealBg)}
.gy-b-genre{color:var(--rose);background:var(--roseBg)}
.gy-b-rak{color:var(--muted);background:var(--soft);border:1px solid var(--line)}
.gy-b-status-read{color:var(--teal);background:var(--tealBg);border:1px solid #b7e4dc}
.gy-b-status-drop{color:var(--amber);background:var(--amberBg);border:1px solid #f0d3a2}
.gy-b-status-wish{color:var(--rose);background:var(--roseBg);border:1px solid #f3c6d8}
.gy-likes{font-size:11.5px;font-weight:800;color:#ffffff;background:linear-gradient(135deg,#e0457b,#b0446f);border-radius:999px;padding:3px 9px;white-space:nowrap;line-height:1.4}
.gy-likes.none{color:var(--muted);background:var(--soft);border:1px solid var(--line);font-weight:700}
.gy-syn{margin:0;font-size:14px;line-height:1.55;color:var(--ink);white-space:pre-wrap}
.gy-tags{display:flex;flex-wrap:wrap;gap:5px}
.gy-tag{font-size:11.5px;color:var(--muted);border:1px dashed var(--toolB);border-radius:8px;padding:2px 7px}
.gy-actions{display:flex;flex-wrap:wrap;gap:6px;margin-top:2px}
.gy-btn{display:inline-flex;align-items:center;justify-content:center;gap:5px;border:1px solid var(--acc);background:var(--acc);color:#ffffff;font:inherit;font-size:12.5px;font-weight:800;border-radius:12px;padding:8px 11px;text-decoration:none;cursor:pointer;min-height:36px}
.gy-btn.gy-read{background:#0f7a70;border-color:#0f7a70;color:#ffffff}
.gy-btn.gy-altread{background:transparent;border-color:var(--acc);color:var(--acc)}
.gy-btn.alt{background:var(--card);color:var(--accent);border-color:var(--toolB)}
.gy-btn.alt.on{background:var(--roseBg);border-color:var(--accent)}
.gy-btn.done-btn.on{background:var(--tealBg);border-color:var(--teal);color:var(--teal)}
.gy-btn.gy-copy{background:transparent;color:var(--acc);border-color:var(--acc)}
.gy-btn.gy-copy.done{background:var(--tealBg);border-color:var(--teal);color:var(--teal)}
.gy-empty{padding:22px 14px;text-align:center;color:var(--muted);font-size:14.5px;border:1px dashed var(--toolB);border-radius:16px}
.gy-alert{padding:12px 14px;border-radius:14px;border:1px solid #f0d3a2;background:var(--amberBg);color:var(--amber);font-size:13.5px;font-weight:700;margin-bottom:10px}
.gy-alert.ok{border-color:#b7e4dc;background:var(--tealBg);color:var(--teal)}
.gy-note{margin:14px 2px 0;font-size:12.5px;line-height:1.5;color:var(--muted)}
.gy-foot{margin-top:20px;text-align:center;font-size:12.5px;color:var(--foot)}
.gy-day{display:inline-flex;align-items:center;gap:6px;margin-top:12px;font-size:13px;font-weight:800;color:#8a4b08;background:#fff4df;border:1px solid #f0d3a2;border-radius:999px;padding:6px 12px;line-height:1.35}
.gy-root.gy-dark .gy-day{color:#f0c27a;background:color-mix(in srgb,#d69a2d 22%,BG);border-color:color-mix(in srgb,#d69a2d 40%,BG)}
.gy-day.alt{color:#0f6b62;background:#e5f7f4;border-color:#b7e4dc}
.gy-root.gy-dark .gy-day.alt{color:#4fd1c5;background:color-mix(in srgb,#0f9d94 20%,BG);border-color:color-mix(in srgb,#0f9d94 40%,BG)}
`;

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
let TAGS = [];
let SHELVES = [];
let STATUSES = ["Tamat", "Berlanjut", "Dihentikan"];
let BOOKS = [];
let GENRES = ["Semua genre"];
let RAKS = ["Semua rak"];

const norm = (s) => String(s || "").toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "");
const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");

function useThemeCss() {
  const theme = useGrokTheme();
  const css = CSS_TEMPLATE.replace(/BG/g, theme.bg.base).replace(/INK/g, theme.text.primary).replace(/CARD/g, theme.bg.elevated).replace(/SUBTLE/g, theme.bg.subtle).replace(/SUB\b/g, theme.text.secondary).replace(/BORDER/g, theme.border.default);
  return { dark: theme.kind === "dark", css };
}

function localDate() {
  const d = new Date();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return d.getFullYear() + "-" + m + "-" + day;
}

function prettyDate(iso) {
  const [y, m, d] = iso.split("-").map((x) => parseInt(x, 10));
  return d + " " + MONTHS[(m || 1) - 1] + " " + y;
}

function hashSeed(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(a) {
  let t0 = a >>> 0;
  return () => {
    t0 = t0 + 1831565813 | 0;
    let t = Math.imul(t0 ^ t0 >>> 15, 1 | t0);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

function pickBooks(list, seed, n) {
  const arr = list.slice();
  const rnd = mulberry32(seed >>> 0);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr.slice(0, Math.min(n, arr.length));
}

function slugOf(u) {
  if (!u) return "";
  let s = String(u).trim().split("#")[0].split("?")[0];
  s = s.replace(/^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//, "");
  s = s.replace(/^(?:www\.|m\.)/i, "");
  const low = s.toLowerCase();
  const at = low.indexOf("52shuku.net/");
  if (at >= 0) s = s.slice(at + "52shuku.net/".length);
  else if (/^gl\//i.test(s)) s = s;
  else if (/^[a-z0-9]+(?:_\d+)?\.html?$/i.test(s)) s = "bare/" + s;
  else return "";
  s = s.replace(/^\/+|\/+$/g, "");
  s = s.replace(/\.html?$/i, "");
  s = s.replace(/_\d+$/, "");
  return s.toLowerCase();
}

function looksLikeUrl(q) {
  const s = String(q || "").trim();
  return /52shuku/i.test(s) || /^https?:\/\//i.test(s) || /\.html?(\?|#|$)/i.test(s) || /^gl\//i.test(s);
}

function readLabel(u) {
  if (!u) return "Buka sumber ↗";
  if (u.indexOf("52shuku.net") >= 0) return "Baca di 52shuku ↗";
  if (u.indexOf("jjwxc.net") >= 0) return "Baca di JJWXC ↗";
  return "Baca terjemahan ↗";
}

function loadJson(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const v = JSON.parse(raw);
    return v == null ? fallback : v;
  } catch (_e) {
    return fallback;
  }
}

function saveJson(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (_e) {}
}

async function fetchGzJson(url) {
  const res = await fetch(url, { cache: "force-cache" });
  if (!res.ok) throw new Error("HTTP " + res.status);
  const buf = new Uint8Array(await res.arrayBuffer());
  let text;
  if (buf.length > 2 && buf[0] === 31 && buf[1] === 139) {
    if (typeof DecompressionStream === "undefined") throw new Error("DecompressionStream tidak didukung");
    const stream = new Blob([buf]).stream().pipeThrough(new DecompressionStream("gzip"));
    text = await new Response(stream).text();
  } else {
    text = new TextDecoder("utf-8").decode(buf);
  }
  return JSON.parse(text);
}

function shelfName(idx) {
  const row = SHELVES[idx];
  return row ? row[1] : "";
}

function primaryShelf(sh) {
  if (!sh || !sh.length) return "";
  for (let i = 0; i < sh.length; i++) {
    const row = SHELVES[sh[i][0]];
    if (row && row[2] === "rak") return row[1];
  }
  return shelfName(sh[0][0]);
}

function prepare(d, synMap) {
  TAGS = d.tags || [];
  SHELVES = d.shelves || [];
  STATUSES = d.statuses || ["Tamat", "Berlanjut", "Dihentikan"];
  const authors = d.authors || [];
  const genres = d.genres || [];
  const syn = synMap || {};
  BOOKS = (d.books || []).map((r) => {
    const tags = (r[8] || []).map((t) => TAGS[t] || "").filter(Boolean);
    const shelves = (r[9] || []).map((pair) => shelfName(pair[0])).filter(Boolean);
    const extra = r[13] || {};
    const alts = extra.alt || [];
    const b = {
      t: r[0] || "",
      o: r[1] || "",
      a: authors[r[2]] || "",
      g: genres[r[3]] || "",
      p: r[4] || 0,
      k: r[5] || 0,
      st: STATUSES[r[7]] || "Tamat",
      tr: tags,
      shelves,
      s: primaryShelf(r[9] || []),
      u: r[10] || "",
      id: r[11] || "",
      slug: slugOf(r[10] || ""),
      y: syn[r[11]] || "",
      alt: alts
    };
    b.hay = norm([b.t, b.o, b.a, b.g, b.s, b.u, b.tr.join(" "), b.shelves.join(" "), alts.join(" ")].join(" "));
    return b;
  });
  const gset = [];
  const gseen = new Set();
  BOOKS.forEach((b) => {
    if (b.g && !gseen.has(b.g)) {
      gseen.add(b.g);
      gset.push(b.g);
    }
  });
  gset.sort((a, b) => a.localeCompare(b, "id"));
  GENRES = ["Semua genre"].concat(gset);
  RAKS = ["Semua rak"].concat(SHELVES.map((s) => s[1]));
}

function fallbackCopy(text) {
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "0";
    ta.style.left = "0";
    ta.style.width = "2em";
    ta.style.height = "2em";
    ta.style.padding = "0";
    ta.style.border = "none";
    ta.style.outline = "none";
    ta.style.boxShadow = "none";
    ta.style.background = "transparent";
    ta.style.opacity = "0";
    ta.style.fontSize = "16px";
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    ta.setSelectionRange(0, ta.value.length);
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (_e) {
      ok = false;
    }
    document.body.removeChild(ta);
    return ok;
  } catch (_e) {
    return false;
  }
}

function CopyLinkButton({ url }) {
  const [copied, setCopied] = useState(false);
  const showCopied = () => {
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2e3);
  };
  const onCopy = () => {
    const fallbackOk = fallbackCopy(url);
    const clip = typeof navigator !== "undefined" ? navigator.clipboard : void 0;
    if (clip && typeof clip.writeText === "function") {
      clip.writeText(url).then(() => showCopied()).catch(() => {
        if (fallbackOk || fallbackCopy(url)) showCopied();
      });
      if (fallbackOk) showCopied();
    } else if (fallbackOk) {
      showCopied();
    }
  };
  return jsxDEV("button", { type: "button", className: "gy-btn gy-copy" + (copied ? " done" : ""), onClick: onCopy, "aria-label": copied ? "Tautan tersalin" : "Salin tautan", title: url, children: copied ? "✓ Tersalin" : "Salin tautan" }, void 0, false, {
    fileName: "rekomendasi-baca-hari-ini.canvas.tsx",
    lineNumber: 1,
    columnNumber: 1
  }, this);
}

function BookCard({ b, n, status, onMark }) {
  const top = n <= 3;
  const st = status || "";
  return jsxDEV("article", { className: "gy-card" + (top ? " gy-top3" : ""), style: { ["--acc"]: top ? "#b0245a" : "#d6336c" }, children: [
    jsxDEV("div", { className: "gy-top", children: [
      jsxDEV("span", { className: "gy-rank" + (top ? " top" : ""), "aria-label": "Rekomendasi " + n, children: "#" + n }, void 0, false, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 2, columnNumber: 1 }, this),
      jsxDEV("div", { className: "gy-h", children: [
        jsxDEV("h3", { className: "gy-t", children: b.t }, void 0, false, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 2, columnNumber: 2 }, this),
        b.o ? jsxDEV("div", { className: "gy-o", children: b.o }, void 0, false, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 2, columnNumber: 3 }, this) : null
      ] }, void 0, true, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 2, columnNumber: 4 }, this),
      jsxDEV("span", { className: "gy-pages" + (b.p ? "" : " none"), children: b.p ? fmt(b.p) + " halaman" : "Halaman tidak tercatat" }, void 0, false, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 2, columnNumber: 5 }, this)
    ] }, void 0, true, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 2, columnNumber: 6 }, this),
    jsxDEV("div", { className: "gy-a", children: ["Penulis: ", jsxDEV("b", { children: b.a || "Tidak tercatat" }, void 0, false, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 2, columnNumber: 7 }, this)] }, void 0, true, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 2, columnNumber: 8 }, this),
    jsxDEV("div", { className: "gy-badges", children: [
      b.st === "Tamat" ? jsxDEV("span", { className: "gy-b gy-b-done", children: "Tamat" }, void 0, false, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 2, columnNumber: 9 }, this) : null,
      jsxDEV("span", { className: "gy-likes" + (b.k ? "" : " none"), children: b.k ? "👍 " + fmt(b.k) + " suka" : "Suka tidak tercatat" }, void 0, false, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 2, columnNumber: 10 }, this),
      b.g ? jsxDEV("span", { className: "gy-b gy-b-genre", children: b.g }, void 0, false, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 2, columnNumber: 11 }, this) : null,
      b.s ? jsxDEV("span", { className: "gy-b gy-b-rak", children: b.s }, void 0, false, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 2, columnNumber: 12 }, this) : null,
      st === "wishlist" ? jsxDEV("span", { className: "gy-b gy-b-status-wish", children: "Ingin baca" }, void 0, false, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 2, columnNumber: 13 }, this) : null,
      st === "read" ? jsxDEV("span", { className: "gy-b gy-b-status-read", children: "Sudah baca" }, void 0, false, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 2, columnNumber: 14 }, this) : null,
      st === "skip" ? jsxDEV("span", { className: "gy-b gy-b-status-drop", children: "Skip" }, void 0, false, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 2, columnNumber: 15 }, this) : null
    ] }, void 0, true, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 2, columnNumber: 16 }, this),
    jsxDEV("p", { className: "gy-syn", children: b.y || "Sinopsis belum tersedia." }, void 0, false, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 2, columnNumber: 17 }, this),
    b.tr.length ? jsxDEV("div", { className: "gy-tags", children: b.tr.map((t) => jsxDEV("span", { className: "gy-tag", children: t }, t, false, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 2, columnNumber: 18 }, this)) }, void 0, false, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 2, columnNumber: 19 }, this) : null,
    jsxDEV("div", { className: "gy-actions", children: [
      b.u ? jsxDEV("a", { className: b.u.indexOf("52shuku.net") >= 0 ? "gy-btn gy-read" : "gy-btn gy-altread", href: b.u, target: "_blank", rel: "noopener noreferrer", children: readLabel(b.u) }, void 0, false, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 2, columnNumber: 20 }, this) : null,
      b.u ? jsxDEV(CopyLinkButton, { url: b.u }, void 0, false, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 2, columnNumber: 21 }, this) : null,
      jsxDEV("button", { type: "button", className: "gy-btn alt" + (st === "wishlist" ? " on" : ""), "aria-pressed": st === "wishlist", onClick: () => onMark(b.id, "wishlist"), children: st === "wishlist" ? "★ Ingin baca" : "Ingin baca" }, void 0, false, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 2, columnNumber: 22 }, this),
      jsxDEV("button", { type: "button", className: "gy-btn alt done-btn" + (st === "read" ? " on" : ""), "aria-pressed": st === "read", onClick: () => onMark(b.id, "read"), children: "Sudah baca" }, void 0, false, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 2, columnNumber: 23 }, this),
      jsxDEV("button", { type: "button", className: "gy-btn alt" + (st === "skip" ? " on" : ""), "aria-pressed": st === "skip", onClick: () => onMark(b.id, "skip"), children: "Skip" }, void 0, false, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 2, columnNumber: 24 }, this)
    ] }, void 0, true, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 2, columnNumber: 25 }, this)
  ] }, void 0, true, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 2, columnNumber: 26 }, this);
}

function LoadedApp() {
  const { dark, css } = useThemeCss();
  const today = localDate();
  const [seed, setSeed] = useState(() => hashSeed("baihe-rekomendasi-hari-ini-" + today));
  const [round, setRound] = useState(0);
  const [q, setQ] = useState("");
  const [genre, setGenre] = useState("Semua genre");
  const [rak, setRak] = useState("Semua rak");
  const [statusTab, setStatusTab] = useState("hide");
  const [avoided, setAvoided] = useState(() => {
    const v = loadJson(AVOID_KEY, []);
    return Array.isArray(v) ? v.filter((x) => typeof x === "string") : [];
  });
  const [avoidPick, setAvoidPick] = useState("");
  const [marks, setMarks] = useState(() => {
    const v = loadJson(STORE_KEY, {});
    return v && typeof v === "object" ? v : {};
  });

  const onMark = (id, next) => {
    setMarks((prev) => {
      const out = { ...prev };
      if (out[id] === next) delete out[id];
      else out[id] = next;
      saveJson(STORE_KEY, out);
      return out;
    });
  };

  const toggleAvoid = (tag) => {
    setAvoided((prev) => {
      const next = prev.indexOf(tag) >= 0 ? prev.filter((x) => x !== tag) : prev.concat([tag]);
      saveJson(AVOID_KEY, next);
      return next;
    });
  };

  const counts = useMemo(() => {
    let wishlist = 0, read = 0, skip = 0;
    for (let i = 0; i < BOOKS.length; i++) {
      const st = marks[BOOKS[i].id];
      if (st === "wishlist") wishlist++;
      else if (st === "read") read++;
      else if (st === "skip") skip++;
    }
    return { wishlist, read, skip, unread: BOOKS.length - read - skip };
  }, [marks]);

  const urlMatch = useMemo(() => {
    if (!looksLikeUrl(q)) return null;
    const slug = slugOf(q);
    if (slug) {
      const hit = BOOKS.find((b) => b.slug && (b.slug === slug || b.slug.endsWith("/" + slug) || slug.endsWith("/" + b.slug)));
      if (hit) return hit;
    }
    const low = q.trim().toLowerCase();
    return BOOKS.find((b) => b.u && (b.u.toLowerCase().indexOf(low) >= 0 || low.indexOf(b.u.toLowerCase()) >= 0)) || null;
  }, [q]);

  const pool = useMemo(() => {
    const query = norm(q.trim());
    return BOOKS.filter((b) => {
      const st = marks[b.id] || "";
      if (urlMatch && b.id === urlMatch.id) return true;
      if (statusTab === "hide" && (st === "read" || st === "skip")) return false;
      if (statusTab === "wishlist" && st !== "wishlist") return false;
      if (statusTab === "read" && st !== "read") return false;
      if (statusTab === "skip" && st !== "skip") return false;
      if (genre !== "Semua genre" && b.g !== genre) return false;
      if (rak !== "Semua rak" && b.shelves.indexOf(rak) < 0) return false;
      if (!urlMatch && avoided.length && b.tr.some((t) => avoided.indexOf(t) >= 0)) return false;
      if (!query) return true;
      if (urlMatch) return b.id === urlMatch.id || b.hay.indexOf(query) >= 0;
      return b.hay.indexOf(query) >= 0;
    });
  }, [q, marks, statusTab, genre, rak, avoided, urlMatch]);

  const displayed = useMemo(() => {
    if (urlMatch) {
      const rest = pool.filter((b) => b.id !== urlMatch.id);
      return [urlMatch].concat(pickBooks(rest, seed, Math.max(0, PICK - 1)));
    }
    return pickBooks(pool, seed, PICK);
  }, [pool, seed, urlMatch]);

  const extraAvoid = avoided.filter((t) => AVOID_CHIPS.indexOf(t) < 0);
  const tagOptions = TAGS.filter((t) => avoided.indexOf(t) < 0);
  const isDaily = round === 0;
  const tabCount = (id) => {
    if (id === "wishlist") return counts.wishlist;
    if (id === "read") return counts.read;
    if (id === "skip") return counts.skip;
    if (id === "all") return BOOKS.length;
    return counts.unread;
  };

  const reshuffle = () => {
    let s = (Math.floor(Math.random() * 4294967296) ^ Date.now() & 4294967295) >>> 0;
    if (s === seed) s = s + 1 >>> 0;
    setSeed(s);
    setRound((n) => n + 1);
  };

  return jsxDEV("div", { className: dark ? "gy-root gy-dark" : "gy-root", children: [
    jsxDEV("style", { children: css }, void 0, false, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 3, columnNumber: 1 }, this),
    jsxDEV("div", { className: "gy-wrap", children: [
      jsxDEV("header", { className: "gy-hero", children: [
        jsxDEV("div", { className: "gy-kicker", children: "Daftar Pustaka · Koleksi Baihe" }, void 0, false, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 3, columnNumber: 2 }, this),
        jsxDEV("h1", { className: "gy-title", children: "Rekomendasi Baca Hari Ini" }, void 0, false, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 3, columnNumber: 3 }, this),
        jsxDEV("p", { className: "gy-sub", children: "Lima puluh novel Baihe dipilih dari seluruh " + fmt(BOOKS.length) + " judul di koleksi. Pilihan awal mengikuti tanggal hari ini. Tekan ↻ Perbarui Rekomendasi kapan saja untuk mengacak 50 judul baru sesuai saringan dan selera Anda." }, void 0, false, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 3, columnNumber: 4 }, this),
        jsxDEV("div", { children: isDaily ? jsxDEV("span", { className: "gy-day", children: "Pilihan Hari Ini · " + prettyDate(today) }, void 0, false, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 3, columnNumber: 5 }, this) : jsxDEV("span", { className: "gy-day alt", children: "Acak ulang #" + round + " · tekan Perbarui Rekomendasi untuk 50 judul lain" }, void 0, false, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 3, columnNumber: 6 }, this) }, void 0, false, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 3, columnNumber: 7 }, this),
        jsxDEV("div", { className: "gy-stats", children: [
          jsxDEV("div", { className: "gy-stat", children: [jsxDEV("b", { children: displayed.length }, void 0, false, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 3, columnNumber: 8 }, this), jsxDEV("span", { children: "tampil sekarang" }, void 0, false, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 3, columnNumber: 9 }, this)] }, void 0, true, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 3, columnNumber: 10 }, this),
          jsxDEV("div", { className: "gy-stat", children: [jsxDEV("b", { children: fmt(counts.unread) }, void 0, false, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 3, columnNumber: 11 }, this), jsxDEV("span", { children: "belum dibaca / belum di-skip" }, void 0, false, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 3, columnNumber: 12 }, this)] }, void 0, true, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 3, columnNumber: 13 }, this),
          jsxDEV("div", { className: "gy-stat", children: [jsxDEV("b", { children: fmt(counts.read + counts.skip) }, void 0, false, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 3, columnNumber: 14 }, this), jsxDEV("span", { children: "sudah baca / skip" }, void 0, false, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 3, columnNumber: 15 }, this)] }, void 0, true, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 3, columnNumber: 16 }, this)
        ] }, void 0, true, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 3, columnNumber: 17 }, this),
        jsxDEV("div", { className: "gy-hero-actions", children: jsxDEV("button", { type: "button", className: "gy-refresh", onClick: reshuffle, children: "↻ Perbarui Rekomendasi" }, void 0, false, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 3, columnNumber: 18 }, this) }, void 0, false, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 3, columnNumber: 19 }, this)
      ] }, void 0, true, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 3, columnNumber: 20 }, this),
      jsxDEV("a", { className: "gy-back", href: HOME, target: "_top", children: "‹ Kembali ke Beranda Koleksi Baihe" }, void 0, false, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 3, columnNumber: 21 }, this),
      jsxDEV("div", { className: "gy-search", children: jsxDEV("div", { className: "gy-searchbox", children: [
        jsxDEV("span", { className: "gy-ico", "aria-hidden": "true", children: "⌕" }, void 0, false, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 3, columnNumber: 22 }, this),
        jsxDEV("input", { className: "gy-input", type: "search", value: q, placeholder: "Cari judul, judul asli, penulis, tag, atau tempel tautan 52shuku…", "aria-label": "Cari novel", onChange: (e) => setQ(e.target.value) }, void 0, false, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 3, columnNumber: 23 }, this),
        q ? jsxDEV("button", { type: "button", className: "gy-clear", onClick: () => setQ(""), children: "Hapus" }, void 0, false, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 3, columnNumber: 24 }, this) : null
      ] }, void 0, true, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 3, columnNumber: 25 }, this) }, void 0, false, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 3, columnNumber: 26 }, this),
      urlMatch ? jsxDEV("div", { className: (marks[urlMatch.id] === "read" || marks[urlMatch.id] === "skip") ? "gy-alert" : "gy-alert ok", children: marks[urlMatch.id] === "read" ? "Sudah pernah dibaca: " + urlMatch.t + " (" + urlMatch.a + ")" : marks[urlMatch.id] === "skip" ? "Pernah di-skip: " + urlMatch.t + " (" + urlMatch.a + ")" : marks[urlMatch.id] === "wishlist" ? "Ada di daftar ingin baca: " + urlMatch.t + " (" + urlMatch.a + ")" : "Belum ditandai: " + urlMatch.t + " (" + urlMatch.a + ") — siap dicek atau ditandai." }, void 0, false, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 3, columnNumber: 27 }, this) : null,
      jsxDEV("div", { className: "gy-filters", children: [
        jsxDEV("div", { className: "gy-frow", children: [
          jsxDEV("span", { className: "gy-flabel", children: "Status" }, void 0, false, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 3, columnNumber: 28 }, this),
          jsxDEV("div", { className: "gy-chips", children: STATUS_TABS.map((tab) => jsxDEV("button", { type: "button", className: (statusTab === tab.id ? "gy-chip on" : "gy-chip") + (tab.id === "hide" ? " gy-toggle" : ""), "aria-pressed": statusTab === tab.id, onClick: () => setStatusTab(tab.id), children: tab.id === "hide" ? tab.label : tab.label + " (" + fmt(tabCount(tab.id)) + ")" }, tab.id, false, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 3, columnNumber: 29 }, this)) }, void 0, false, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 3, columnNumber: 30 }, this)
        ] }, void 0, true, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 3, columnNumber: 31 }, this),
        jsxDEV("div", { className: "gy-frow", children: [
          jsxDEV("span", { className: "gy-flabel", children: "Hindari" }, void 0, false, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 3, columnNumber: 32 }, this),
          jsxDEV("div", { className: "gy-chips", children: [
            AVOID_CHIPS.filter((t) => TAGS.indexOf(t) >= 0).map((tag) => {
              const on = avoided.indexOf(tag) >= 0;
              return jsxDEV("button", { type: "button", className: on ? "gy-chip on" : "gy-chip", "aria-pressed": on, onClick: () => toggleAvoid(tag), children: on ? "✕ " + tag : tag }, tag, false, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 3, columnNumber: 33 }, this);
            }),
            extraAvoid.map((tag) => jsxDEV("button", { type: "button", className: "gy-chip on", "aria-pressed": true, onClick: () => toggleAvoid(tag), children: "✕ " + tag }, tag, false, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 3, columnNumber: 34 }, this))
          ] }, void 0, true, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 3, columnNumber: 35 }, this)
        ] }, void 0, true, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 3, columnNumber: 36 }, this),
        jsxDEV("div", { className: "gy-frow", children: [
          jsxDEV("span", { className: "gy-flabel", children: "Tag" }, void 0, false, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 3, columnNumber: 37 }, this),
          jsxDEV("select", { className: "gy-select", "aria-label": "Tambah tag yang dihindari", value: avoidPick, onChange: (e) => {
            const v = e.target.value;
            setAvoidPick("");
            if (v) toggleAvoid(v);
          }, children: [jsxDEV("option", { value: "", children: "Pilih tag lain untuk dihindari…" }, void 0, false, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 3, columnNumber: 38 }, this)].concat(tagOptions.map((t) => jsxDEV("option", { value: t, children: t }, t, false, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 3, columnNumber: 39 }, this))) }, void 0, true, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 3, columnNumber: 40 }, this)
        ] }, void 0, true, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 3, columnNumber: 41 }, this),
        jsxDEV("div", { className: "gy-frow", children: [
          jsxDEV("span", { className: "gy-flabel", children: "Genre" }, void 0, false, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 3, columnNumber: 42 }, this),
          jsxDEV("select", { className: "gy-select", "aria-label": "Saring berdasarkan genre", value: genre, onChange: (e) => setGenre(e.target.value), children: GENRES.map((g) => jsxDEV("option", { value: g, children: g }, g, false, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 3, columnNumber: 43 }, this)) }, void 0, false, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 3, columnNumber: 44 }, this)
        ] }, void 0, true, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 3, columnNumber: 45 }, this),
        jsxDEV("div", { className: "gy-frow", children: [
          jsxDEV("span", { className: "gy-flabel", children: "Rak" }, void 0, false, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 3, columnNumber: 46 }, this),
          jsxDEV("select", { className: "gy-select", "aria-label": "Saring berdasarkan rak", value: rak, onChange: (e) => setRak(e.target.value), children: RAKS.map((s) => jsxDEV("option", { value: s, children: s }, s, false, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 3, columnNumber: 47 }, this)) }, void 0, false, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 3, columnNumber: 48 }, this)
        ] }, void 0, true, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 3, columnNumber: 49 }, this)
      ] }, void 0, true, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 3, columnNumber: 50 }, this),
      jsxDEV("p", { className: "gy-count", children: "Menampilkan " + displayed.length + " rekomendasi dari " + fmt(pool.length) + " judul yang cocok" + (isDaily ? " · pilihan hari ini" : " · acak ulang") + (avoided.length ? " · menghindari " + avoided.length + " tag" : "") }, void 0, false, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 3, columnNumber: 51 }, this),
      displayed.length === 0 ? jsxDEV("div", { className: "gy-empty", children: "Belum ada judul yang cocok. Coba longgarkan saringan, matikan hindari tag, atau tekan Perbarui Rekomendasi." }, void 0, false, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 3, columnNumber: 52 }, this) : jsxDEV("div", { className: "gy-grid", children: displayed.map((b, i) => jsxDEV(BookCard, { b, n: i + 1, status: marks[b.id] || "", onMark }, b.id, false, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 3, columnNumber: 53 }, this)) }, void 0, false, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 3, columnNumber: 54 }, this),
      jsxDEV("p", { className: "gy-note", children: "Rekomendasi diambil dari seluruh koleksi Baihe. Status Ingin baca, Sudah baca, dan Skip disimpan di peramban ini. Sinopsis ditampilkan lengkap dalam bahasa Indonesia. Jumlah halaman dan suka mengikuti catatan 52shuku." }, void 0, false, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 3, columnNumber: 55 }, this),
      jsxDEV("p", { className: "gy-foot", children: "Daftar Pustaka · Koleksi Baihe · Rekomendasi Baca Hari Ini" }, void 0, false, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 3, columnNumber: 56 }, this)
    ] }, void 0, true, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 3, columnNumber: 57 }, this)
  ] }, void 0, true, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 3, columnNumber: 58 }, this);
}

function App() {
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const d = await fetchGzJson(new URL("../data/filter-index.json.gz", location.href).href);
        let syn = {};
        try {
          const s = await fetchGzJson(new URL("../data/synopses.json.gz", location.href).href);
          syn = (s && s.byId) || s || {};
        } catch (_e) {
          syn = {};
        }
        prepare(d, syn);
        if (alive) setReady(true);
      } catch (_e) {
        if (alive) setFailed(true);
      }
    })();
    return () => {
      alive = false;
    };
  }, []);
  const { dark, css } = useThemeCss();
  if (!ready) {
    return jsxDEV("div", { className: dark ? "gy-root gy-dark" : "gy-root", children: [
      jsxDEV("style", { children: css }, void 0, false, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 4, columnNumber: 1 }, this),
      jsxDEV("div", { className: "gy-wrap", children: [
        jsxDEV("a", { className: "gy-back", href: HOME, target: "_top", children: "‹ Kembali ke Beranda Koleksi Baihe" }, void 0, false, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 4, columnNumber: 2 }, this),
        jsxDEV("div", { className: "gy-empty", children: failed ? "Data koleksi gagal dimuat. Coba muat ulang halaman." : "Memuat koleksi Baihe…" }, void 0, false, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 4, columnNumber: 3 }, this)
      ] }, void 0, true, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 4, columnNumber: 4 }, this)
    ] }, void 0, true, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 4, columnNumber: 5 }, this);
  }
  return jsxDEV(LoadedApp, {}, void 0, false, { fileName: "rekomendasi-baca-hari-ini.canvas.tsx", lineNumber: 4, columnNumber: 6 }, this);
}

export {
  App as default
};
