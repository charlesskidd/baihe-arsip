globalThis.__cursorCanvasSourceAnchors={"sourceFile":"mode-bandingkan-novel.canvas.tsx"};

const HOME = "../index.html";
const STORE_KEY = "baihe-mode-bandingkan-novel-v1";
const PAGE = 50;
const MAX_PICK = 3;
const DEFAULT_IDS = [
  "r8-02-a-watchful-glance",
  "r9-01-the-female-general-and-her-lucky-little-wife",
  "r6-25-transmigrated-into-the-scumbag-alpha-of-a-wastel"
];
const MAX_NOTICE = "Maksimal 3 novel bisa dibandingkan sekaligus. Hapus salah satu dulu untuk mengganti.";

const MOODS = [
  { id: "manis", label: "Manis & Fluff", kws: ["manis", "fluff", "memanjakan", "gula", "sweet", "romantis", "bucin", "saling memanjakan"] },
  { id: "komedi", label: "Komedi & Ringan", kws: ["komedi", "lucu", "kocak", "humor", "santai", "ringan", "menghibur", "menggemaskan"] },
  { id: "healing", label: "Healing & Slow Burn", kws: ["healing", "hangat", "penyembuhan", "slow burn", "perlahan", "slice of life", "kampus", "sehari-hari"] },
  { id: "angst", label: "Angst & Haru", kws: ["angst", "menyayat", "air mata", "patah hati", "krematorium", "mengejar istri", "penyesalan", "sedih", "pilu", "tragis", "tragedi", "sakit hati"] },
  { id: "tegang", label: "Tegang & Misteri", kws: ["misteri", "horor", "thriller", "kiamat", "survival", "infinite flow", "detektif", "pembunuhan", "zombie", "supranatural", "hantu", "tegang"] },
  { id: "power", label: "Power Couple & Balas Dendam", kws: ["balas dendam", "reinkarnasi", "kuat sama kuat", "power couple", "jenderal", "permaisuri", "kaisar", "ceo", "ratu", "tak terkalahkan"] }
];

const CSS_TEMPLATE = `
.gy-root{--bg:var(--p-bg);--ink:var(--p-text);--card:var(--p-surface);--hero1:var(--p-tint-2);--hero2:var(--p-surface);--hero3:var(--p-surface);--heroB:var(--p-border);--kick:var(--p-primary);--title:var(--p-primary-dark);--sub:var(--p-muted);--statB:var(--p-border);--accent:var(--p-primary);--muted:var(--p-muted);--sbB:var(--p-border);--sbBg:var(--p-surface);--clearBg:var(--p-tint);--toolB:var(--p-border);--secB:var(--p-border);--chipBg:var(--p-tint);--chipInk:var(--p-primary);--chipOn:var(--p-primary);--soft:var(--p-tint-2);--line:var(--p-border);--foot:var(--p-muted);--teal:var(--p-primary);--tealBg:var(--p-tint);--amber:var(--p-primary);--amberBg:var(--p-tint);--rose:var(--p-primary);--roseBg:var(--p-tint);--shadow:var(--p-shadow);background:var(--bg);color:var(--ink);min-height:100vh;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Noto Sans",sans-serif;-webkit-text-size-adjust:100%}
.gy-root.gy-dark{--bg:BG;--ink:INK;--card:CARD;--hero1:var(--p-tint-2);--hero2:var(--p-surface);--hero3:var(--p-surface);--heroB:var(--p-border);--kick:var(--p-primary);--title:var(--p-primary-dark);--sub:SUB;--statB:BORDER;--accent:var(--p-primary);--muted:SUB;--sbB:var(--p-border);--sbBg:SUBTLE;--clearBg:var(--p-tint);--toolB:BORDER;--secB:BORDER;--chipBg:SUBTLE;--chipInk:SUB;--chipOn:var(--p-primary);--soft:SUBTLE;--line:BORDER;--foot:SUB;--teal:var(--p-primary);--tealBg:var(--p-tint);--amber:var(--p-primary);--amberBg:var(--p-tint);--rose:var(--p-primary);--roseBg:var(--p-tint);--shadow:var(--p-shadow)}
.gy-wrap{max-width:1180px;margin:0 auto;padding:16px 14px 48px}
.gy-hero{border-radius:20px;padding:22px 20px 20px;background:var(--p-tint-2);border:1px solid var(--heroB);box-shadow:0 6px 20px rgba(var(--p-shadow-rgb),0.08)}
.gy-kicker{font-size:12px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:var(--kick)}
.gy-title{margin:4px 0 6px;font-size:27px;line-height:1.18;font-weight:900;color:var(--title)}
.gy-sub{margin:0;font-size:14.5px;line-height:1.55;color:var(--sub)}
.gy-stats{display:flex;gap:8px;margin-top:14px;flex-wrap:wrap}
.gy-stat{flex:1 1 100px;background:var(--card);border:1px solid var(--statB);border-radius:14px;padding:10px 12px}
.gy-stat b{display:block;font-size:22px;font-weight:900;color:var(--accent)}
.gy-stat span{font-size:12.5px;color:var(--muted)}
.gy-hero-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}
.gy-refresh{display:inline-flex;align-items:center;justify-content:center;gap:6px;border:0;background:var(--p-surface);color:var(--p-on-primary);font:inherit;font-size:14px;font-weight:800;border-radius:14px;padding:11px 16px;cursor:pointer;box-shadow:0 4px 12px rgba(var(--p-shadow-rgb),0.22)}
.gy-refresh:active{transform:scale(0.98)}
.gy-refresh.alt{background:var(--card);color:var(--accent);border:1px solid var(--toolB);box-shadow:none}
.gy-back{display:inline-flex;align-items:center;gap:6px;margin:12px 2px 0;font-size:13.5px;font-weight:700;color:var(--accent);text-decoration:none}
.gy-search{position:sticky;top:0;z-index:5;background:var(--bg);padding:12px 0 8px;margin-top:6px}
.gy-searchbox{display:flex;align-items:center;gap:8px;border:2px solid var(--sbB);border-radius:16px;padding:0 6px 0 14px;background:var(--sbBg);box-shadow:0 3px 12px rgba(var(--p-shadow-rgb),0.07)}
.gy-searchbox:focus-within{border-color:var(--p-primary)}
.gy-ico{font-size:17px;line-height:1;color:var(--kick)}
.gy-input{flex:1;border:0;outline:0;background:transparent;font-size:15.5px;padding:13px 0;color:var(--ink);min-width:0}
.gy-input::-webkit-search-cancel-button{display:none}
.gy-clear{border:0;background:var(--clearBg);color:var(--accent);font-weight:800;font-size:13px;border-radius:12px;padding:9px 12px;cursor:pointer}
.gy-filters{display:flex;flex-direction:column;gap:8px;margin:4px 0 10px}
.gy-frow{display:flex;align-items:flex-start;gap:8px}
.gy-flabel{flex:none;width:64px;padding-top:8px;font-size:11.5px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}
.gy-select{flex:1;min-width:0;border:1px solid var(--toolB);background:var(--chipBg);color:var(--ink);font:inherit;font-size:14px;font-weight:700;border-radius:12px;padding:9px 10px}
.gy-count{margin:2px 2px 10px;font-size:13px;color:var(--muted)}
.gy-grid{display:grid;grid-template-columns:1fr;gap:12px}
@media (min-width:680px){.gy-grid{grid-template-columns:1fr 1fr}}
.gy-compare{display:grid;grid-template-columns:1fr;gap:12px;margin:8px 0 16px}
@media (min-width:720px){.gy-compare.n2{grid-template-columns:1fr 1fr}}
@media (min-width:980px){.gy-compare.n3{grid-template-columns:1fr 1fr 1fr}}
.gy-card{border:1px solid var(--secB);border-left:5px solid var(--acc);border-radius:18px;background:var(--card);padding:14px 14px 12px;box-shadow:0 2px 10px var(--shadow);display:flex;flex-direction:column;gap:8px}
.gy-card.gy-top3{border-color:var(--p-border)}
.gy-top{display:flex;align-items:flex-start;gap:8px}
.gy-rank{flex:none;min-width:34px;height:30px;padding:0 8px;border-radius:9px;display:flex;align-items:center;justify-content:center;font-size:12.5px;font-weight:900;color:var(--p-primary);background:var(--p-tint);border:1px solid var(--p-border);white-space:nowrap}
.gy-compare .gy-rank{height:auto;min-height:30px;padding:5px 8px}
.gy-rank.top{color:var(--p-on-primary);background:var(--p-surface);border-color:var(--p-primary)}
.gy-root.gy-dark .gy-rank{color:var(--p-primary);background:color-mix(in srgb,var(--p-primary) 22%,BG);border-color:color-mix(in srgb,var(--p-primary) 42%,BG)}
.gy-root.gy-dark .gy-rank.top{color:var(--p-on-primary);background:var(--p-surface);border-color:var(--p-primary)}
.gy-h{flex:1;min-width:0}
.gy-t{margin:0;font-size:16.5px;font-weight:800;line-height:1.3;color:var(--title);overflow-wrap:break-word}
.gy-o{margin-top:2px;font-size:12.5px;color:var(--muted);line-height:1.4;word-break:break-word}
.gy-pages{flex-shrink:0;white-space:nowrap;font-size:12.5px;font-weight:900;color:var(--p-on-primary);background:var(--p-primary);border-radius:999px;padding:5px 10px;line-height:1.3}
.gy-pages.none{color:var(--muted);background:var(--soft);border:1px solid var(--line);font-weight:700;white-space:normal;max-width:110px;text-align:center}
.gy-root.gy-dark .gy-pages{background:var(--p-primary)}
.gy-a{font-size:13px;color:var(--sub)}
.gy-a b{font-weight:700;color:var(--ink)}
.gy-badges{display:flex;flex-wrap:wrap;gap:6px}
.gy-b{font-size:11.5px;font-weight:800;border-radius:999px;padding:3px 9px;line-height:1.4}
.gy-b-done{color:var(--teal);background:var(--tealBg)}
.gy-b-genre{color:var(--rose);background:var(--roseBg)}
.gy-b-rak{color:var(--muted);background:var(--soft);border:1px solid var(--line)}
.gy-b-he{color:var(--teal);background:var(--tealBg);border:1px solid var(--p-border)}
.gy-b-be{color:var(--p-primary);background:var(--p-tint);border:1px solid var(--p-border)}
.gy-root.gy-dark .gy-b-be{color:var(--p-primary);background:color-mix(in srgb,var(--p-primary) 22%,BG);border-color:color-mix(in srgb,var(--p-primary) 42%,BG)}
.gy-b-netral{color:var(--muted);background:var(--soft);border:1px solid var(--line)}
.gy-b-mood{color:var(--amber);background:var(--amberBg);border:1px solid var(--p-border)}
.gy-b-pop{color:var(--p-on-primary);background:var(--p-surface)}
.gy-b-short{color:var(--teal);background:var(--tealBg);border:1px solid var(--p-border)}
.gy-likes{font-size:11.5px;font-weight:800;color:var(--p-on-primary);background:var(--p-surface);border-radius:999px;padding:3px 9px;white-space:nowrap;line-height:1.4}
.gy-likes.none{color:var(--muted);background:var(--soft);border:1px solid var(--line);font-weight:700}
.gy-syn{margin:0;font-size:14px;line-height:1.55;color:var(--ink);white-space:pre-wrap}
.gy-tags{display:flex;flex-wrap:wrap;gap:5px}
.gy-tag{font-size:11.5px;color:var(--muted);border:1px dashed var(--toolB);border-radius:8px;padding:2px 7px}
.gy-tag.shared{color:var(--rose);background:var(--roseBg);border-style:solid;border-color:var(--p-border);font-weight:800}
.gy-actions{display:flex;flex-wrap:wrap;gap:6px;margin-top:2px}
.gy-btn{display:inline-flex;align-items:center;justify-content:center;gap:5px;border:1px solid var(--acc);background:var(--acc);color:var(--p-on-primary);font:inherit;font-size:12.5px;font-weight:800;border-radius:12px;padding:8px 11px;text-decoration:none;cursor:pointer;min-height:36px}
.gy-btn.gy-read{background:var(--p-primary);border-color:var(--p-primary);color:var(--p-on-primary)}
.gy-btn.gy-altread{background:transparent;border-color:var(--acc);color:var(--acc)}
.gy-btn.alt{background:var(--card);color:var(--accent);border-color:var(--toolB)}
.gy-btn.alt.on{background:var(--roseBg);border-color:var(--accent)}
.gy-btn.gy-copy{background:transparent;color:var(--acc);border-color:var(--acc)}
.gy-btn.gy-copy.done{background:var(--tealBg);border-color:var(--teal);color:var(--teal)}
.gy-empty{padding:22px 14px;text-align:center;color:var(--muted);font-size:14.5px;border:1px dashed var(--toolB);border-radius:16px}
.gy-alert{padding:12px 14px;border-radius:14px;border:1px solid var(--p-border);background:var(--amberBg);color:var(--amber);font-size:13.5px;font-weight:700;margin:8px 0 10px}
.gy-alert.ok{border-color:var(--p-border);background:var(--tealBg);color:var(--teal)}
.gy-note{margin:14px 2px 0;font-size:12.5px;line-height:1.5;color:var(--muted)}
.gy-foot{margin-top:20px;text-align:center;font-size:12.5px;color:var(--foot)}
.gy-sec-title{margin:18px 2px 8px;font-size:18px;font-weight:900;color:var(--title)}
.gy-sum{display:grid;grid-template-columns:1fr;gap:8px;margin:12px 0 8px}
@media (min-width:720px){.gy-sum{grid-template-columns:1fr 1fr 1fr}}
.gy-sumitem{background:var(--card);border:1px solid var(--statB);border-radius:14px;padding:12px 14px}
.gy-sumitem b{display:block;font-size:12px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:var(--kick);margin-bottom:4px}
.gy-sumitem span{font-size:13.5px;line-height:1.45;color:var(--ink)}
.gy-pager{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:14px 0 4px}
.gy-pagebtn{border:1px solid var(--toolB);background:var(--card);color:var(--accent);font:inherit;font-size:13px;font-weight:800;border-radius:12px;padding:8px 12px;cursor:pointer;min-height:36px}
.gy-pagebtn.on{background:var(--chipOn);border-color:var(--chipOn);color:var(--p-on-primary)}
.gy-pagebtn:disabled{opacity:.45;cursor:default}
.gy-day{display:inline-flex;align-items:center;gap:6px;margin-top:12px;font-size:13px;font-weight:800;color:var(--p-primary);background:var(--p-tint);border:1px solid var(--p-border);border-radius:999px;padding:6px 12px;line-height:1.35}
.gy-root.gy-dark .gy-day{color:var(--p-primary);background:color-mix(in srgb,var(--p-primary) 22%,BG);border-color:color-mix(in srgb,var(--p-primary) 40%,BG)}
`;

let TAGS = [];
let SHELVES = [];
let STATUSES = ["Tamat", "Berlanjut", "Dihentikan"];
let BOOKS = [];
let BOOK_BY_ID = {};
let GENRES = ["Semua genre"];

const norm = (s) => String(s || "").toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "");
const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");

function useThemeCss() {
  const theme = useGrokTheme();
  const css = CSS_TEMPLATE.replace(/BG/g, theme.bg.base).replace(/INK/g, theme.text.primary).replace(/CARD/g, theme.bg.elevated).replace(/SUBTLE/g, theme.bg.subtle).replace(/SUB\b/g, theme.text.secondary).replace(/BORDER/g, theme.border.default);
  return { dark: theme.kind === "dark", css };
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

function hasToken(text, token) {
  const re = new RegExp("(?:^|[^a-z0-9])(?:1\\s*v\\s*1\\s*)?" + token + "(?:[^a-z0-9]|$)", "i");
  return re.test(text);
}

function classifyEnding(text) {
  const t = String(text || "");
  if (hasToken(t, "be") || /bad ending|sad ending|tragedi|tragis|akhir sedih/i.test(t)) return "be";
  if (hasToken(t, "he") || /happy ending|akhir bahagia|teks manis|saling memanjakan|\bmanis\b|komedi|healing|\bringan\b/i.test(t)) return "he";
  return "netral";
}

function scoreMoods(text) {
  const t = norm(text);
  const scored = [];
  for (let i = 0; i < MOODS.length; i++) {
    const m = MOODS[i];
    let score = 0;
    for (let k = 0; k < m.kws.length; k++) {
      if (t.indexOf(norm(m.kws[k])) >= 0) score++;
    }
    if (score) scored.push({ id: m.id, label: m.label, score });
  }
  scored.sort((a, b) => b.score - a.score || a.label.localeCompare(b.label, "id"));
  return scored;
}

function classifyBook(b) {
  const hay = [b.g, (b.tr || []).join(" "), b.y || ""].join(" ");
  b.ending = classifyEnding(hay);
  const moods = scoreMoods(hay);
  b.moods = moods.map((m) => m.id);
  b.moodLabels = moods.slice(0, 2).map((m) => m.label);
  b.hay = norm([b.t, b.o, b.a, b.g, b.s, b.u, (b.tr || []).join(" "), (b.shelves || []).join(" "), (b.alt || []).join(" "), b.y || "", b.moodLabels.join(" "), b.ending].join(" "));
}

function endingLabel(id) {
  if (id === "he") return "✓ HE / Aman";
  if (id === "be") return "⚠ Peringatan BE";
  return "• Netral";
}

function prepare(d, synMap) {
  TAGS = d.tags || [];
  SHELVES = d.shelves || [];
  STATUSES = d.statuses || ["Tamat", "Berlanjut", "Dihentikan"];
  const authors = d.authors || [];
  const genres = d.genres || [];
  const syn = synMap || {};
  BOOK_BY_ID = {};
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
    classifyBook(b);
    BOOK_BY_ID[b.id] = b;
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
}

function validIds(ids) {
  const out = [];
  const seen = new Set();
  (ids || []).forEach((id) => {
    if (!id || seen.has(id) || !BOOK_BY_ID[id]) return;
    seen.add(id);
    out.push(id);
  });
  return out.slice(0, MAX_PICK);
}

function defaultIds() {
  const picked = validIds(DEFAULT_IDS);
  if (picked.length === MAX_PICK) return picked;
  const extra = BOOKS.slice().sort((a, b) => (b.k || 0) - (a.k || 0));
  for (let i = 0; i < extra.length && picked.length < MAX_PICK; i++) {
    if (picked.indexOf(extra[i].id) < 0) picked.push(extra[i].id);
  }
  return picked;
}

function pickRandomIds(n) {
  const arr = BOOKS.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr.slice(0, Math.min(n, arr.length)).map((b) => b.id);
}

function sharedTagsOf(books) {
  if (books.length < 2) return [];
  const counts = {};
  books.forEach((b) => {
    const seen = new Set();
    (b.tr || []).forEach((t) => {
      if (seen.has(t)) return;
      seen.add(t);
      counts[t] = (counts[t] || 0) + 1;
    });
  });
  return Object.keys(counts).filter((t) => counts[t] >= 2).sort((a, b) => a.localeCompare(b, "id"));
}

function sharedMoodsOf(books) {
  if (books.length < 2) return [];
  const counts = {};
  books.forEach((b) => {
    const seen = new Set();
    (b.moodLabels || []).forEach((t) => {
      if (seen.has(t)) return;
      seen.add(t);
      counts[t] = (counts[t] || 0) + 1;
    });
  });
  return Object.keys(counts).filter((t) => counts[t] >= 2).sort((a, b) => a.localeCompare(b, "id"));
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
    fileName: "mode-bandingkan-novel.canvas.tsx",
    lineNumber: 1,
    columnNumber: 1
  }, this);
}

function CompareCard({ b, n, shared, isPopular, isShortest, onRemove }) {
  return jsxDEV("article", { className: "gy-card gy-top3", style: { ["--acc"]: "var(--p-primary)" }, children: [
    jsxDEV("div", { className: "gy-top", children: [
      jsxDEV("span", { className: "gy-rank top", "aria-label": "Pilihan " + n, children: "Pilihan " + n }, void 0, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 2, columnNumber: 1 }, this),
      jsxDEV("div", { className: "gy-h", children: [
        jsxDEV("h3", { className: "gy-t", children: b.t }, void 0, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 2, columnNumber: 2 }, this),
        b.o ? jsxDEV("div", { className: "gy-o", children: b.o }, void 0, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 2, columnNumber: 3 }, this) : null
      ] }, void 0, true, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 2, columnNumber: 4 }, this),
      jsxDEV("span", { className: "gy-pages" + (b.p ? "" : " none"), children: b.p ? fmt(b.p) + " halaman" : "Halaman tidak tercatat" }, void 0, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 2, columnNumber: 5 }, this)
    ] }, void 0, true, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 2, columnNumber: 6 }, this),
    jsxDEV("div", { className: "gy-a", children: ["Penulis: ", jsxDEV("b", { children: b.a || "Tidak tercatat" }, void 0, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 2, columnNumber: 7 }, this)] }, void 0, true, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 2, columnNumber: 8 }, this),
    jsxDEV("div", { className: "gy-badges", children: [
      jsxDEV("span", { className: "gy-likes" + (b.k ? "" : " none"), children: b.k ? "👍 " + fmt(b.k) + " suka" : "Suka tidak tercatat" }, void 0, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 2, columnNumber: 9 }, this),
      isPopular ? jsxDEV("span", { className: "gy-b gy-b-pop", children: "Paling Populer" }, void 0, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 2, columnNumber: 10 }, this) : null,
      isShortest ? jsxDEV("span", { className: "gy-b gy-b-short", children: "Lebih Ringkas" }, void 0, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 2, columnNumber: 11 }, this) : null,
      jsxDEV("span", { className: "gy-b " + (b.ending === "he" ? "gy-b-he" : b.ending === "be" ? "gy-b-be" : "gy-b-netral"), children: endingLabel(b.ending) }, void 0, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 2, columnNumber: 12 }, this),
      (b.moodLabels || []).map((lab) => jsxDEV("span", { className: "gy-b gy-b-mood", children: lab }, lab, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 2, columnNumber: 13 }, this)),
      b.g ? jsxDEV("span", { className: "gy-b gy-b-genre", children: b.g }, void 0, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 2, columnNumber: 14 }, this) : null
    ] }, void 0, true, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 2, columnNumber: 15 }, this),
    jsxDEV("p", { className: "gy-syn", children: b.y || "Sinopsis belum tersedia." }, void 0, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 2, columnNumber: 16 }, this),
    b.tr.length ? jsxDEV("div", { className: "gy-tags", children: b.tr.map((t) => {
      const on = shared.indexOf(t) >= 0;
      return jsxDEV("span", { className: on ? "gy-tag shared" : "gy-tag", children: on ? "★ " + t : t }, t, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 2, columnNumber: 17 }, this);
    }) }, void 0, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 2, columnNumber: 18 }, this) : null,
    jsxDEV("div", { className: "gy-actions", children: [
      b.u ? jsxDEV("a", { className: b.u.indexOf("52shuku.net") >= 0 ? "gy-btn gy-read" : "gy-btn gy-altread", href: b.u, target: "_blank", rel: "noopener noreferrer", children: readLabel(b.u) }, void 0, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 2, columnNumber: 19 }, this) : null,
      b.u ? jsxDEV(CopyLinkButton, { url: b.u }, void 0, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 2, columnNumber: 20 }, this) : null,
      jsxDEV("button", { type: "button", className: "gy-btn alt", onClick: () => onRemove(b.id), children: "Hapus" }, void 0, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 2, columnNumber: 21 }, this)
    ] }, void 0, true, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 2, columnNumber: 22 }, this)
  ] }, void 0, true, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 2, columnNumber: 23 }, this);
}

function CatalogCard({ b, selected, onToggle }) {
  return jsxDEV("article", { className: "gy-card" + (selected ? " gy-top3" : ""), style: { ["--acc"]: selected ? "var(--p-primary)" : "var(--p-primary)" }, children: [
    jsxDEV("div", { className: "gy-top", children: [
      jsxDEV("div", { className: "gy-h", children: [
        jsxDEV("h3", { className: "gy-t", children: b.t }, void 0, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 3, columnNumber: 1 }, this),
        b.o ? jsxDEV("div", { className: "gy-o", children: b.o }, void 0, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 3, columnNumber: 2 }, this) : null
      ] }, void 0, true, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 3, columnNumber: 3 }, this),
      jsxDEV("span", { className: "gy-pages" + (b.p ? "" : " none"), children: b.p ? fmt(b.p) + " halaman" : "Halaman tidak tercatat" }, void 0, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 3, columnNumber: 4 }, this)
    ] }, void 0, true, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 3, columnNumber: 5 }, this),
    jsxDEV("div", { className: "gy-a", children: ["Penulis: ", jsxDEV("b", { children: b.a || "Tidak tercatat" }, void 0, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 3, columnNumber: 6 }, this)] }, void 0, true, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 3, columnNumber: 7 }, this),
    jsxDEV("div", { className: "gy-badges", children: [
      jsxDEV("span", { className: "gy-likes" + (b.k ? "" : " none"), children: b.k ? "👍 " + fmt(b.k) + " suka" : "Suka tidak tercatat" }, void 0, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 3, columnNumber: 8 }, this),
      jsxDEV("span", { className: "gy-b " + (b.ending === "he" ? "gy-b-he" : b.ending === "be" ? "gy-b-be" : "gy-b-netral"), children: endingLabel(b.ending) }, void 0, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 3, columnNumber: 9 }, this),
      b.g ? jsxDEV("span", { className: "gy-b gy-b-genre", children: b.g }, void 0, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 3, columnNumber: 10 }, this) : null
    ] }, void 0, true, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 3, columnNumber: 11 }, this),
    jsxDEV("p", { className: "gy-syn", children: b.y || "Sinopsis belum tersedia." }, void 0, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 3, columnNumber: 12 }, this),
    b.tr.length ? jsxDEV("div", { className: "gy-tags", children: b.tr.slice(0, 8).map((t) => jsxDEV("span", { className: "gy-tag", children: t }, t, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 3, columnNumber: 13 }, this)) }, void 0, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 3, columnNumber: 14 }, this) : null,
    jsxDEV("div", { className: "gy-actions", children: [
      jsxDEV("button", { type: "button", className: "gy-btn alt" + (selected ? " on" : ""), "aria-pressed": selected, onClick: () => onToggle(b.id), children: selected ? "✓ Sedang dibandingkan" : "+ Bandingkan" }, void 0, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 3, columnNumber: 15 }, this),
      b.u ? jsxDEV("a", { className: b.u.indexOf("52shuku.net") >= 0 ? "gy-btn gy-read" : "gy-btn gy-altread", href: b.u, target: "_blank", rel: "noopener noreferrer", children: readLabel(b.u) }, void 0, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 3, columnNumber: 16 }, this) : null
    ] }, void 0, true, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 3, columnNumber: 17 }, this)
  ] }, void 0, true, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 3, columnNumber: 18 }, this);
}

function pageButtons(page, pages) {
  const out = [];
  const add = (n) => {
    if (n >= 1 && n <= pages && out.indexOf(n) < 0) out.push(n);
  };
  add(1);
  for (let i = page - 1; i <= page + 1; i++) add(i);
  add(pages);
  out.sort((a, b) => a - b);
  return out;
}

function LoadedApp() {
  const { dark, css } = useThemeCss();
  const [ids, setIds] = useState(() => {
    const stored = loadJson(STORE_KEY, null);
    if (stored == null) return defaultIds();
    if (Array.isArray(stored)) return validIds(stored);
    if (stored && Array.isArray(stored.ids)) return validIds(stored.ids);
    return defaultIds();
  });
  const [q, setQ] = useState("");
  const [genre, setGenre] = useState("Semua genre");
  const [page, setPage] = useState(1);
  const [notice, setNotice] = useState("");

  const persist = (next) => {
    setIds(next);
    saveJson(STORE_KEY, next);
  };

  const selected = ids.map((id) => BOOK_BY_ID[id]).filter(Boolean);
  const shared = sharedTagsOf(selected);
  const popular = selected.length ? selected.reduce((best, b) => (b.k || 0) > (best.k || 0) ? b : best, selected[0]) : null;
  const withPages = selected.filter((b) => b.p);
  const shortest = withPages.length ? withPages.reduce((best, b) => (b.p || 0) < (best.p || 0) ? b : best, withPages[0]) : null;
  const thickest = withPages.length ? withPages.reduce((best, b) => (b.p || 0) > (best.p || 0) ? b : best, withPages[0]) : null;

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
      if (urlMatch && b.id === urlMatch.id) return true;
      if (genre !== "Semua genre" && b.g !== genre) return false;
      if (!query) return true;
      if (urlMatch) return b.id === urlMatch.id || b.hay.indexOf(query) >= 0;
      return b.hay.indexOf(query) >= 0;
    });
  }, [q, genre, urlMatch]);

  const pages = Math.max(1, Math.ceil(pool.length / PAGE));
  const safePage = Math.min(page, pages);
  const start = (safePage - 1) * PAGE;
  const displayed = pool.slice(start, start + PAGE);

  const onToggle = (id) => {
    if (ids.indexOf(id) >= 0) {
      persist(ids.filter((x) => x !== id));
      setNotice("");
      return;
    }
    if (ids.length >= MAX_PICK) {
      setNotice(MAX_NOTICE);
      return;
    }
    persist(ids.concat([id]));
    setNotice("");
  };

  const onRemove = (id) => {
    persist(ids.filter((x) => x !== id));
    setNotice("");
  };

  const reshuffle = () => {
    persist(pickRandomIds(MAX_PICK));
    setNotice("");
  };

  const clearPick = () => {
    persist([]);
    setNotice("");
  };

  const overlapText = (() => {
    if (shared.length) return shared.slice(0, 8).join(", ") + (shared.length > 8 ? "…" : "");
    const moods = sharedMoodsOf(selected);
    if (moods.length) return "Mood bersama: " + moods.join(", ");
    return "Beda nuansa — cocok dipilih sesuai mood";
  })();

  const pagesText = shortest && thickest ? (shortest.t + " (" + fmt(shortest.p) + " hal.) vs " + thickest.t + " (" + fmt(thickest.p) + " hal.)") : "Halaman tidak tercatat";

  return jsxDEV("div", { className: dark ? "gy-root gy-dark" : "gy-root", children: [
    jsxDEV("style", { children: css }, void 0, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 4, columnNumber: 1 }, this),
    jsxDEV("div", { className: "gy-wrap", children: [
      jsxDEV("header", { className: "gy-hero", children: [
        jsxDEV("div", { className: "gy-kicker", children: "Daftar Pustaka · Koleksi Baihe" }, void 0, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 4, columnNumber: 2 }, this),
        jsxDEV("h1", { className: "gy-title", children: "Mode Bandingkan Novel" }, void 0, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 4, columnNumber: 3 }, this),
        jsxDEV("p", { className: "gy-sub", children: "Bandingkan hingga 3 novel Baihe berdampingan dari seluruh " + fmt(BOOKS.length) + " judul. Lihat popularitas, ketebalan, sinyal ending, mood, tag bersama, dan sinopsis lengkap sebelum memilih bacaan berikutnya." }, void 0, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 4, columnNumber: 4 }, this),
        jsxDEV("div", { children: jsxDEV("span", { className: "gy-day", children: selected.length + " dari 3 novel di meja perbandingan" }, void 0, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 4, columnNumber: 5 }, this) }, void 0, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 4, columnNumber: 6 }, this),
        jsxDEV("div", { className: "gy-stats", children: [
          jsxDEV("div", { className: "gy-stat", children: [jsxDEV("b", { children: fmt(BOOKS.length) }, void 0, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 4, columnNumber: 7 }, this), jsxDEV("span", { children: "judul di katalog" }, void 0, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 4, columnNumber: 8 }, this)] }, void 0, true, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 4, columnNumber: 9 }, this),
          jsxDEV("div", { className: "gy-stat", children: [jsxDEV("b", { children: selected.length }, void 0, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 4, columnNumber: 10 }, this), jsxDEV("span", { children: "sedang dibandingkan" }, void 0, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 4, columnNumber: 11 }, this)] }, void 0, true, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 4, columnNumber: 12 }, this),
          jsxDEV("div", { className: "gy-stat", children: [jsxDEV("b", { children: shared.length }, void 0, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 4, columnNumber: 13 }, this), jsxDEV("span", { children: "tag bersama" }, void 0, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 4, columnNumber: 14 }, this)] }, void 0, true, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 4, columnNumber: 15 }, this)
        ] }, void 0, true, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 4, columnNumber: 16 }, this),
        jsxDEV("div", { className: "gy-hero-actions", children: [
          jsxDEV("button", { type: "button", className: "gy-refresh", onClick: reshuffle, children: "↻ Acak 3 Pembanding" }, void 0, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 4, columnNumber: 17 }, this),
          jsxDEV("button", { type: "button", className: "gy-refresh alt", onClick: clearPick, children: "Kosongkan pilihan" }, void 0, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 4, columnNumber: 18 }, this)
        ] }, void 0, true, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 4, columnNumber: 19 }, this)
      ] }, void 0, true, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 4, columnNumber: 20 }, this),
      jsxDEV("a", { className: "gy-back", href: HOME, target: "_top", children: "‹ Kembali ke Beranda Koleksi Baihe" }, void 0, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 4, columnNumber: 21 }, this),
      jsxDEV("h2", { className: "gy-sec-title", children: "Meja Perbandingan" }, void 0, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 4, columnNumber: 22 }, this),
      selected.length >= 2 ? jsxDEV("div", { className: "gy-sum", children: [
        jsxDEV("div", { className: "gy-sumitem", children: [
          jsxDEV("b", { children: "Paling Populer" }, void 0, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 4, columnNumber: 23 }, this),
          jsxDEV("span", { children: popular ? popular.t + " · 👍 " + fmt(popular.k || 0) : "—" }, void 0, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 4, columnNumber: 24 }, this)
        ] }, void 0, true, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 4, columnNumber: 25 }, this),
        jsxDEV("div", { className: "gy-sumitem", children: [
          jsxDEV("b", { children: "Paling Ringkas vs Tertebal" }, void 0, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 4, columnNumber: 26 }, this),
          jsxDEV("span", { children: pagesText }, void 0, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 4, columnNumber: 27 }, this)
        ] }, void 0, true, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 4, columnNumber: 28 }, this),
        jsxDEV("div", { className: "gy-sumitem", children: [
          jsxDEV("b", { children: "Kesamaan Tag & Mood" }, void 0, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 4, columnNumber: 29 }, this),
          jsxDEV("span", { children: overlapText }, void 0, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 4, columnNumber: 30 }, this)
        ] }, void 0, true, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 4, columnNumber: 31 }, this)
      ] }, void 0, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 4, columnNumber: 32 }, this) : null,
      notice ? jsxDEV("div", { className: "gy-alert", children: notice }, void 0, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 4, columnNumber: 33 }, this) : null,
      selected.length === 0 ? jsxDEV("div", { className: "gy-empty", children: "Meja perbandingan masih kosong. Pilih novel dari katalog di bawah, atau tekan ↻ Acak 3 Pembanding." }, void 0, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 4, columnNumber: 34 }, this) : jsxDEV("div", { className: "gy-compare n" + selected.length, children: selected.map((b, i) => jsxDEV(CompareCard, { b, n: i + 1, shared, isPopular: !!(popular && selected.length >= 2 && b.id === popular.id), isShortest: !!(shortest && selected.length >= 2 && b.id === shortest.id && (!thickest || shortest.id !== thickest.id)), onRemove }, b.id, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 4, columnNumber: 35 }, this)) }, void 0, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 4, columnNumber: 36 }, this),
      jsxDEV("h2", { className: "gy-sec-title", children: "Katalog Lengkap" }, void 0, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 4, columnNumber: 37 }, this),
      jsxDEV("div", { className: "gy-search", children: jsxDEV("div", { className: "gy-searchbox", children: [
        jsxDEV("span", { className: "gy-ico", "aria-hidden": "true", children: "⌕" }, void 0, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 4, columnNumber: 38 }, this),
        jsxDEV("input", { className: "gy-input", type: "search", value: q, placeholder: "Cari judul, penulis, tag, atau tempel tautan 52shuku untuk dibandingkan...", "aria-label": "Cari novel untuk dibandingkan", onChange: (e) => {
          setQ(e.target.value);
          setPage(1);
        } }, void 0, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 4, columnNumber: 39 }, this),
        q ? jsxDEV("button", { type: "button", className: "gy-clear", onClick: () => {
          setQ("");
          setPage(1);
        }, children: "Hapus" }, void 0, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 4, columnNumber: 40 }, this) : null
      ] }, void 0, true, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 4, columnNumber: 41 }, this) }, void 0, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 4, columnNumber: 42 }, this),
      urlMatch ? jsxDEV("div", { className: "gy-alert ok", children: "Tautan cocok: " + urlMatch.t + " (" + (urlMatch.a || "penulis tidak tercatat") + ") — siap ditambahkan ke meja perbandingan." }, void 0, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 4, columnNumber: 43 }, this) : looksLikeUrl(q) ? jsxDEV("div", { className: "gy-alert", children: "Tautan 52shuku tidak ditemukan di katalog. Coba tautan novel atau bab yang lain." }, void 0, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 4, columnNumber: 44 }, this) : null,
      jsxDEV("div", { className: "gy-filters", children: jsxDEV("div", { className: "gy-frow", children: [
        jsxDEV("span", { className: "gy-flabel", children: "Genre" }, void 0, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 4, columnNumber: 45 }, this),
        jsxDEV("select", { className: "gy-select", "aria-label": "Saring berdasarkan genre", value: genre, onChange: (e) => {
          setGenre(e.target.value);
          setPage(1);
        }, children: GENRES.map((g) => jsxDEV("option", { value: g, children: g }, g, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 4, columnNumber: 46 }, this)) }, void 0, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 4, columnNumber: 47 }, this)
      ] }, void 0, true, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 4, columnNumber: 48 }, this) }, void 0, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 4, columnNumber: 49 }, this),
      jsxDEV("p", { className: "gy-count", children: "Menampilkan " + displayed.length + " dari " + fmt(pool.length) + " judul yang cocok · halaman " + safePage + " dari " + pages }, void 0, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 4, columnNumber: 50 }, this),
      displayed.length === 0 ? jsxDEV("div", { className: "gy-empty", children: "Belum ada judul yang cocok. Coba kata lain, ganti genre, atau tempel tautan 52shuku." }, void 0, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 4, columnNumber: 51 }, this) : jsxDEV("div", { className: "gy-grid", children: displayed.map((b) => jsxDEV(CatalogCard, { b, selected: ids.indexOf(b.id) >= 0, onToggle }, b.id, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 4, columnNumber: 52 }, this)) }, void 0, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 4, columnNumber: 53 }, this),
      pages > 1 ? jsxDEV("div", { className: "gy-pager", children: [
        jsxDEV("button", { type: "button", className: "gy-pagebtn", disabled: safePage <= 1, onClick: () => setPage(safePage - 1), children: "Sebelumnya" }, void 0, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 4, columnNumber: 54 }, this)
      ].concat(pageButtons(safePage, pages).map((n, i, arr) => {
        const gap = i > 0 && n - arr[i - 1] > 1;
        const btn = jsxDEV("button", { type: "button", className: n === safePage ? "gy-pagebtn on" : "gy-pagebtn", onClick: () => setPage(n), children: String(n) }, "p" + n, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 4, columnNumber: 55 }, this);
        return gap ? [jsxDEV("span", { children: "…" }, "e" + n, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 4, columnNumber: 56 }, this), btn] : btn;
      })).concat([
        jsxDEV("button", { type: "button", className: "gy-pagebtn", disabled: safePage >= pages, onClick: () => setPage(safePage + 1), children: "Berikutnya" }, void 0, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 4, columnNumber: 57 }, this)
      ]) }, void 0, true, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 4, columnNumber: 58 }, this) : null,
      jsxDEV("p", { className: "gy-note", children: "Pilihan perbandingan disimpan di peramban ini. Sinopsis ditampilkan lengkap dalam bahasa Indonesia. Jumlah halaman dan suka mengikuti catatan 52shuku. Tag bertanda ★ muncul di lebih dari satu novel yang sedang dibandingkan." }, void 0, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 4, columnNumber: 59 }, this),
      jsxDEV("p", { className: "gy-foot", children: "Daftar Pustaka · Koleksi Baihe · Mode Bandingkan Novel" }, void 0, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 4, columnNumber: 60 }, this)
    ] }, void 0, true, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 4, columnNumber: 61 }, this)
  ] }, void 0, true, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 4, columnNumber: 62 }, this);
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
      jsxDEV("style", { children: css }, void 0, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 5, columnNumber: 1 }, this),
      jsxDEV("div", { className: "gy-wrap", children: [
        jsxDEV("a", { className: "gy-back", href: HOME, target: "_top", children: "‹ Kembali ke Beranda Koleksi Baihe" }, void 0, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 5, columnNumber: 2 }, this),
        jsxDEV("div", { className: "gy-empty", children: failed ? "Data koleksi gagal dimuat. Coba muat ulang halaman." : "Memuat koleksi Baihe…" }, void 0, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 5, columnNumber: 3 }, this)
      ] }, void 0, true, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 5, columnNumber: 4 }, this)
    ] }, void 0, true, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 5, columnNumber: 5 }, this);
  }
  return jsxDEV(LoadedApp, {}, void 0, false, { fileName: "mode-bandingkan-novel.canvas.tsx", lineNumber: 5, columnNumber: 6 }, this);
}

export {
  App as default
};
