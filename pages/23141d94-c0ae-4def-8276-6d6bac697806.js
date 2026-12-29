globalThis.__cursorCanvasSourceAnchors={"sourceFile":"radar-mood-ending.canvas.tsx"};

const HOME = "../index.html";
const PAGE = 50;
const PICK = 50;

const MOODS = [
  { id: "manis", label: "Manis & Fluff", kws: ["manis", "fluff", "memanjakan", "gula", "sweet", "romantis", "bucin", "saling memanjakan"] },
  { id: "komedi", label: "Komedi & Ringan", kws: ["komedi", "lucu", "kocak", "humor", "santai", "ringan", "menghibur", "menggemaskan"] },
  { id: "healing", label: "Healing & Slow Burn", kws: ["healing", "hangat", "penyembuhan", "slow burn", "perlahan", "slice of life", "kampus", "sehari-hari"] },
  { id: "angst", label: "Angst & Haru", kws: ["angst", "menyayat", "air mata", "patah hati", "krematorium", "mengejar istri", "penyesalan", "sedih", "pilu", "tragis", "tragedi", "sakit hati"] },
  { id: "tegang", label: "Tegang & Misteri", kws: ["misteri", "horor", "thriller", "kiamat", "survival", "infinite flow", "detektif", "pembunuhan", "zombie", "supranatural", "hantu", "tegang"] },
  { id: "power", label: "Power Couple & Balas Dendam", kws: ["balas dendam", "reinkarnasi", "kuat sama kuat", "power couple", "jenderal", "permaisuri", "kaisar", "ceo", "ratu", "tak terkalahkan"] }
];

const ENDINGS = [
  { id: "semua", label: "Semua" },
  { id: "he", label: "HE / Aman" },
  { id: "netral", label: "Belum Tertera" },
  { id: "be", label: "Peringatan BE" }
];

const SORTS = [
  { id: "likes", label: "Paling banyak disukai" },
  { id: "pages", label: "Paling tebal" },
  { id: "title", label: "Judul A–Z" }
];

const CSS_TEMPLATE = `
.gy-root{--bg:var(--p-bg);--ink:var(--p-text);--card:var(--p-surface);--hero1:var(--p-tint-2);--hero2:var(--p-surface);--hero3:var(--p-surface);--heroB:var(--p-border);--kick:var(--p-primary);--title:var(--p-primary-dark);--sub:var(--p-muted);--statB:var(--p-border);--accent:var(--p-primary);--muted:var(--p-muted);--sbB:var(--p-border);--sbBg:var(--p-surface);--clearBg:var(--p-tint);--toolB:var(--p-border);--secB:var(--p-border);--chipBg:var(--p-tint);--chipInk:var(--p-primary);--chipOn:var(--p-primary);--soft:var(--p-tint-2);--line:var(--p-border);--foot:var(--p-muted);--teal:var(--p-primary);--tealBg:var(--p-tint);--amber:var(--p-primary);--amberBg:var(--p-tint);--rose:var(--p-primary);--roseBg:var(--p-tint);--shadow:var(--p-shadow);background:var(--bg);color:var(--ink);min-height:100vh;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Noto Sans",sans-serif;-webkit-text-size-adjust:100%}
.gy-root.gy-dark{--bg:BG;--ink:INK;--card:CARD;--hero1:var(--p-tint-2);--hero2:var(--p-surface);--hero3:var(--p-surface);--heroB:var(--p-border);--kick:var(--p-primary);--title:var(--p-primary-dark);--sub:SUB;--statB:BORDER;--accent:var(--p-primary);--muted:SUB;--sbB:var(--p-border);--sbBg:SUBTLE;--clearBg:var(--p-tint);--toolB:BORDER;--secB:BORDER;--chipBg:SUBTLE;--chipInk:SUB;--chipOn:var(--p-primary);--soft:SUBTLE;--line:BORDER;--foot:SUB;--teal:var(--p-primary);--tealBg:var(--p-tint);--amber:var(--p-primary);--amberBg:var(--p-tint);--rose:var(--p-primary);--roseBg:var(--p-tint);--shadow:var(--p-shadow)}
.gy-wrap{max-width:760px;margin:0 auto;padding:16px 14px 48px}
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
.gy-flabel{flex:none;width:72px;padding-top:8px;font-size:11.5px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}
.gy-chips{display:flex;gap:6px;flex-wrap:wrap;padding:2px 0 4px}
.gy-chip{flex:none;border:1px solid var(--toolB);background:var(--chipBg);color:var(--chipInk);font:inherit;font-size:13px;font-weight:700;border-radius:999px;padding:7px 12px;cursor:pointer;white-space:nowrap}
.gy-chip.on{background:var(--chipOn);border-color:var(--chipOn);color:var(--p-on-primary)}
.gy-chip.gy-toggle.on{background:var(--p-primary);border-color:var(--p-primary);color:var(--p-on-primary)}
.gy-chip.gy-reset{color:var(--accent);border-style:dashed}
.gy-select{flex:1;min-width:0;border:1px solid var(--toolB);background:var(--chipBg);color:var(--ink);font:inherit;font-size:14px;font-weight:700;border-radius:12px;padding:9px 10px}
.gy-count{margin:2px 2px 10px;font-size:13px;color:var(--muted)}
.gy-grid{display:grid;grid-template-columns:1fr;gap:12px}
@media (min-width:680px){.gy-grid{grid-template-columns:1fr 1fr}}
.gy-card{border:1px solid var(--secB);border-left:5px solid var(--acc);border-radius:18px;background:var(--card);padding:14px 14px 12px;box-shadow:0 2px 10px var(--shadow);display:flex;flex-direction:column;gap:8px}
.gy-card.gy-top3{border-color:var(--p-border)}
.gy-top{display:flex;align-items:flex-start;gap:8px}
.gy-rank{flex:none;min-width:34px;height:30px;padding:0 6px;border-radius:9px;display:flex;align-items:center;justify-content:center;font-size:12.5px;font-weight:900;color:var(--p-primary);background:var(--p-tint);border:1px solid var(--p-border)}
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
.gy-likes{font-size:11.5px;font-weight:800;color:var(--p-on-primary);background:var(--p-surface);border-radius:999px;padding:3px 9px;white-space:nowrap;line-height:1.4}
.gy-likes.none{color:var(--muted);background:var(--soft);border:1px solid var(--line);font-weight:700}
.gy-syn{margin:0;font-size:14px;line-height:1.55;color:var(--ink);white-space:pre-wrap}
.gy-tags{display:flex;flex-wrap:wrap;gap:5px}
.gy-tag{font-size:11.5px;color:var(--muted);border:1px dashed var(--toolB);border-radius:8px;padding:2px 7px}
.gy-actions{display:flex;flex-wrap:wrap;gap:6px;margin-top:2px}
.gy-btn{display:inline-flex;align-items:center;justify-content:center;gap:5px;border:1px solid var(--acc);background:var(--acc);color:var(--p-on-primary);font:inherit;font-size:12.5px;font-weight:800;border-radius:12px;padding:8px 11px;text-decoration:none;cursor:pointer;min-height:36px}
.gy-btn.gy-read{background:var(--p-primary);border-color:var(--p-primary);color:var(--p-on-primary)}
.gy-btn.gy-altread{background:transparent;border-color:var(--acc);color:var(--acc)}
.gy-btn.gy-copy{background:transparent;color:var(--acc);border-color:var(--acc)}
.gy-btn.gy-copy.done{background:var(--tealBg);border-color:var(--teal);color:var(--teal)}
.gy-empty{padding:22px 14px;text-align:center;color:var(--muted);font-size:14.5px;border:1px dashed var(--toolB);border-radius:16px}
.gy-note{margin:14px 2px 0;font-size:12.5px;line-height:1.5;color:var(--muted)}
.gy-foot{margin-top:20px;text-align:center;font-size:12.5px;color:var(--foot)}
.gy-more{display:flex;gap:8px;margin:14px 0 4px;flex-wrap:wrap}
.gy-tool{flex:1;border:1px solid var(--toolB);background:var(--card);color:var(--accent);font-weight:700;font-size:13.5px;border-radius:12px;padding:11px 10px;cursor:pointer}
.gy-day{display:inline-flex;align-items:center;gap:6px;margin-top:12px;font-size:13px;font-weight:800;color:var(--p-primary);background:var(--p-tint);border:1px solid var(--p-border);border-radius:999px;padding:6px 12px;line-height:1.35}
.gy-root.gy-dark .gy-day{color:var(--p-primary);background:color-mix(in srgb,var(--p-primary) 22%,BG);border-color:color-mix(in srgb,var(--p-primary) 40%,BG)}
.gy-day.alt{color:var(--p-text);background:var(--p-tint);border-color:var(--p-border)}
.gy-root.gy-dark .gy-day.alt{color:var(--p-primary);background:color-mix(in srgb,var(--p-primary) 20%,BG);border-color:color-mix(in srgb,var(--p-primary) 40%,BG)}
`;

let TAGS = [];
let SHELVES = [];
let STATUSES = ["Tamat", "Berlanjut", "Dihentikan"];
let BOOKS = [];
let GENRES = ["Semua genre"];
let SYN_READY = false;

const norm = (s) => String(s || "").toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "");
const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");

function useThemeCss() {
  const theme = useGrokTheme();
  const css = CSS_TEMPLATE.replace(/BG/g, theme.bg.base).replace(/INK/g, theme.text.primary).replace(/CARD/g, theme.bg.elevated).replace(/SUBTLE/g, theme.bg.subtle).replace(/SUB\b/g, theme.text.secondary).replace(/BORDER/g, theme.border.default);
  return { dark: theme.kind === "dark", css };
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
  b.angst = b.moods.indexOf("angst") >= 0;
  b.hay = norm([b.t, b.o, b.a, b.g, b.s, b.u, (b.tr || []).join(" "), (b.shelves || []).join(" "), (b.alt || []).join(" "), b.y || "", b.moodLabels.join(" "), b.ending].join(" "));
}

function endingLabel(id) {
  if (id === "he") return "✓ HE / Aman";
  if (id === "be") return "⚠ Peringatan BE / Tragedi";
  return "• Ending Netral";
}

function prepare(d, synMap) {
  TAGS = d.tags || [];
  SHELVES = d.shelves || [];
  STATUSES = d.statuses || ["Tamat", "Berlanjut", "Dihentikan"];
  const authors = d.authors || [];
  const genres = d.genres || [];
  const syn = synMap || {};
  SYN_READY = !!(synMap && Object.keys(syn).length);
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
    fileName: "radar-mood-ending.canvas.tsx",
    lineNumber: 1,
    columnNumber: 1
  }, this);
}

function BookCard({ b, n }) {
  const top = n <= 3;
  return jsxDEV("article", { className: "gy-card" + (top ? " gy-top3" : ""), style: { ["--acc"]: top ? "var(--p-primary)" : "var(--p-primary)" }, children: [
    jsxDEV("div", { className: "gy-top", children: [
      jsxDEV("span", { className: "gy-rank" + (top ? " top" : ""), "aria-label": "Nomor " + n, children: "#" + n }, void 0, false, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 2, columnNumber: 1 }, this),
      jsxDEV("div", { className: "gy-h", children: [
        jsxDEV("h3", { className: "gy-t", children: b.t }, void 0, false, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 2, columnNumber: 2 }, this),
        b.o ? jsxDEV("div", { className: "gy-o", children: b.o }, void 0, false, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 2, columnNumber: 3 }, this) : null
      ] }, void 0, true, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 2, columnNumber: 4 }, this),
      jsxDEV("span", { className: "gy-pages" + (b.p ? "" : " none"), children: b.p ? fmt(b.p) + " halaman" : "Halaman tidak tercatat" }, void 0, false, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 2, columnNumber: 5 }, this)
    ] }, void 0, true, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 2, columnNumber: 6 }, this),
    jsxDEV("div", { className: "gy-a", children: ["Penulis: ", jsxDEV("b", { children: b.a || "Tidak tercatat" }, void 0, false, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 2, columnNumber: 7 }, this)] }, void 0, true, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 2, columnNumber: 8 }, this),
    jsxDEV("div", { className: "gy-badges", children: [
      b.st === "Tamat" ? jsxDEV("span", { className: "gy-b gy-b-done", children: "Tamat" }, void 0, false, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 2, columnNumber: 9 }, this) : null,
      jsxDEV("span", { className: "gy-likes" + (b.k ? "" : " none"), children: b.k ? "👍 " + fmt(b.k) + " suka" : "Suka tidak tercatat" }, void 0, false, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 2, columnNumber: 10 }, this),
      jsxDEV("span", { className: "gy-b " + (b.ending === "he" ? "gy-b-he" : b.ending === "be" ? "gy-b-be" : "gy-b-netral"), children: endingLabel(b.ending) }, void 0, false, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 2, columnNumber: 11 }, this),
      (b.moodLabels || []).map((lab) => jsxDEV("span", { className: "gy-b gy-b-mood", children: lab }, lab, false, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 2, columnNumber: 12 }, this)),
      b.g ? jsxDEV("span", { className: "gy-b gy-b-genre", children: b.g }, void 0, false, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 2, columnNumber: 13 }, this) : null,
      b.s ? jsxDEV("span", { className: "gy-b gy-b-rak", children: b.s }, void 0, false, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 2, columnNumber: 14 }, this) : null
    ] }, void 0, true, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 2, columnNumber: 15 }, this),
    jsxDEV("p", { className: "gy-syn", children: b.y || "Sinopsis belum tersedia." }, void 0, false, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 2, columnNumber: 16 }, this),
    b.tr.length ? jsxDEV("div", { className: "gy-tags", children: b.tr.map((t) => jsxDEV("span", { className: "gy-tag", children: t }, t, false, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 2, columnNumber: 17 }, this)) }, void 0, false, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 2, columnNumber: 18 }, this) : null,
    jsxDEV("div", { className: "gy-actions", children: [
      b.u ? jsxDEV("a", { className: b.u.indexOf("52shuku.net") >= 0 ? "gy-btn gy-read" : "gy-btn gy-altread", href: b.u, target: "_blank", rel: "noopener noreferrer", children: readLabel(b.u) }, void 0, false, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 2, columnNumber: 19 }, this) : null,
      b.u ? jsxDEV(CopyLinkButton, { url: b.u }, void 0, false, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 2, columnNumber: 20 }, this) : null
    ] }, void 0, true, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 2, columnNumber: 21 }, this)
  ] }, void 0, true, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 2, columnNumber: 22 }, this);
}

function sortBooks(list, sort) {
  const arr = list.slice();
  if (sort === "pages") {
    arr.sort((a, b) => (b.p || 0) - (a.p || 0) || (b.k || 0) - (a.k || 0) || a.t.localeCompare(b.t, "id"));
  } else if (sort === "title") {
    arr.sort((a, b) => a.t.localeCompare(b.t, "id") || (b.k || 0) - (a.k || 0));
  } else {
    arr.sort((a, b) => (b.k || 0) - (a.k || 0) || (b.p || 0) - (a.p || 0) || a.t.localeCompare(b.t, "id"));
  }
  return arr;
}

function LoadedApp({ synTick }) {
  const { dark, css } = useThemeCss();
  const [q, setQ] = useState("");
  const [genre, setGenre] = useState("Semua genre");
  const [mood, setMood] = useState("semua");
  const [ending, setEnding] = useState("semua");
  const [safeBe, setSafeBe] = useState(true);
  const [safeAngst, setSafeAngst] = useState(false);
  const [sort, setSort] = useState("likes");
  const [limit, setLimit] = useState(PAGE);
  const [shuffleSeed, setShuffleSeed] = useState(0);

  const resetFilters = () => {
    setQ("");
    setGenre("Semua genre");
    setMood("semua");
    setEnding("semua");
    setSafeBe(true);
    setSafeAngst(false);
    setSort("likes");
    setLimit(PAGE);
    setShuffleSeed(0);
  };

  const urlMatch = useMemo(() => {
    if (!looksLikeUrl(q)) return null;
    const slug = slugOf(q);
    if (slug) {
      const hit = BOOKS.find((b) => b.slug && (b.slug === slug || b.slug.endsWith("/" + slug) || slug.endsWith("/" + b.slug)));
      if (hit) return hit;
    }
    const low = q.trim().toLowerCase();
    return BOOKS.find((b) => b.u && (b.u.toLowerCase().indexOf(low) >= 0 || low.indexOf(b.u.toLowerCase()) >= 0)) || null;
  }, [q, synTick]);

  const scoped = useMemo(() => {
    const query = norm(q.trim());
    return BOOKS.filter((b) => {
      if (urlMatch && b.id === urlMatch.id) return true;
      if (genre !== "Semua genre" && b.g !== genre) return false;
      if (!query) return true;
      if (urlMatch) return b.id === urlMatch.id || b.hay.indexOf(query) >= 0;
      return b.hay.indexOf(query) >= 0;
    });
  }, [q, genre, urlMatch, synTick]);

  const afterSafe = useMemo(() => {
    return scoped.filter((b) => {
      if (urlMatch && b.id === urlMatch.id) return true;
      if (safeAngst && b.angst) return false;
      if (safeBe && ending !== "be" && b.ending === "be") return false;
      return true;
    });
  }, [scoped, safeBe, safeAngst, ending, urlMatch]);

  const afterMood = useMemo(() => {
    if (mood === "semua") return afterSafe;
    return afterSafe.filter((b) => (urlMatch && b.id === urlMatch.id) || b.moods.indexOf(mood) >= 0);
  }, [afterSafe, mood, urlMatch]);

  const pool = useMemo(() => {
    if (ending === "semua") return afterMood;
    return afterMood.filter((b) => (urlMatch && b.id === urlMatch.id) || b.ending === ending);
  }, [afterMood, ending, urlMatch]);

  const moodCounts = useMemo(() => {
    const base = ending === "semua" ? afterSafe : afterSafe.filter((b) => b.ending === ending);
    const c = { semua: base.length };
    MOODS.forEach((m) => {
      c[m.id] = base.filter((b) => b.moods.indexOf(m.id) >= 0).length;
    });
    return c;
  }, [afterSafe, ending, synTick]);

  const endingCounts = useMemo(() => {
    const base = mood === "semua" ? afterSafe : afterSafe.filter((b) => b.moods.indexOf(mood) >= 0);
    return {
      semua: safeBe && ending !== "be" ? base.filter((b) => b.ending !== "be").length : base.length,
      he: base.filter((b) => b.ending === "he").length,
      netral: base.filter((b) => b.ending === "netral").length,
      be: scoped.filter((b) => (mood === "semua" || b.moods.indexOf(mood) >= 0) && (!safeAngst || !b.angst) && b.ending === "be").length
    };
  }, [afterSafe, scoped, mood, safeBe, safeAngst, ending, synTick]);

  const stats = useMemo(() => {
    let he = 0, be = 0, netral = 0;
    BOOKS.forEach((b) => {
      if (b.ending === "he") he++;
      else if (b.ending === "be") be++;
      else netral++;
    });
    return { he, be, netral };
  }, [synTick]);

  const ranked = useMemo(() => sortBooks(pool, sort), [pool, sort, synTick]);
  const shuffled = useMemo(() => shuffleSeed ? pickBooks(pool, shuffleSeed, PICK) : null, [pool, shuffleSeed, synTick]);
  const displayed = shuffled || ranked.slice(0, limit);
  const remaining = shuffled ? 0 : Math.max(0, ranked.length - displayed.length);

  const reshuffle = () => {
    let s = (Math.floor(Math.random() * 4294967296) ^ Date.now() & 4294967295) >>> 0;
    if (s === shuffleSeed) s = s + 1 >>> 0;
    if (!s) s = hashSeed(String(Date.now()));
    setShuffleSeed(s);
    setLimit(PAGE);
  };

  const onFilterChange = (fn) => {
    fn();
    setLimit(PAGE);
    setShuffleSeed(0);
  };

  return jsxDEV("div", { className: dark ? "gy-root gy-dark" : "gy-root", children: [
    jsxDEV("style", { children: css }, void 0, false, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 3, columnNumber: 1 }, this),
    jsxDEV("div", { className: "gy-wrap", children: [
      jsxDEV("header", { className: "gy-hero", children: [
        jsxDEV("div", { className: "gy-kicker", children: "Daftar Pustaka · Koleksi Baihe" }, void 0, false, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 3, columnNumber: 2 }, this),
        jsxDEV("h1", { className: "gy-title", children: "Radar Mood & Ending" }, void 0, false, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 3, columnNumber: 3 }, this),
        jsxDEV("p", { className: "gy-sub", children: "Jelajahi seluruh " + fmt(BOOKS.length) + " judul Baihe menurut mood cerita dan sinyal ending. Mode aman menyembunyikan judul BE atau tragedi sampai Anda memilih filter Peringatan BE. Sinopsis ditampilkan lengkap dalam bahasa Indonesia." }, void 0, false, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 3, columnNumber: 4 }, this),
        jsxDEV("div", { children: jsxDEV("span", { className: safeBe && ending !== "be" ? "gy-day alt" : "gy-day", children: ending === "be" ? "Menampilkan judul dengan Peringatan BE / Tragedi" : safeBe ? "Mode aman aktif · judul BE & tragedi disembunyikan" : "Mode aman nonaktif · semua sinyal ending ditampilkan" }, void 0, false, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 3, columnNumber: 5 }, this) }, void 0, false, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 3, columnNumber: 6 }, this),
        jsxDEV("div", { className: "gy-stats", children: [
          jsxDEV("div", { className: "gy-stat", children: [jsxDEV("b", { children: fmt(BOOKS.length) }, void 0, false, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 3, columnNumber: 7 }, this), jsxDEV("span", { children: "judul di katalog" }, void 0, false, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 3, columnNumber: 8 }, this)] }, void 0, true, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 3, columnNumber: 9 }, this),
          jsxDEV("div", { className: "gy-stat", children: [jsxDEV("b", { children: fmt(stats.he) }, void 0, false, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 3, columnNumber: 10 }, this), jsxDEV("span", { children: "HE / Aman" }, void 0, false, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 3, columnNumber: 11 }, this)] }, void 0, true, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 3, columnNumber: 12 }, this),
          jsxDEV("div", { className: "gy-stat", children: [jsxDEV("b", { children: fmt(stats.be) }, void 0, false, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 3, columnNumber: 13 }, this), jsxDEV("span", { children: "Peringatan BE" }, void 0, false, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 3, columnNumber: 14 }, this)] }, void 0, true, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 3, columnNumber: 15 }, this)
        ] }, void 0, true, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 3, columnNumber: 16 }, this),
        jsxDEV("div", { className: "gy-hero-actions", children: [
          jsxDEV("button", { type: "button", className: "gy-refresh", onClick: reshuffle, children: "↻ Acak 50 Judul" }, void 0, false, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 3, columnNumber: 17 }, this)
        ] }, void 0, true, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 3, columnNumber: 18 }, this)
      ] }, void 0, true, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 3, columnNumber: 19 }, this),
      jsxDEV("a", { className: "gy-back", href: HOME, target: "_top", children: "‹ Kembali ke Beranda Koleksi Baihe" }, void 0, false, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 3, columnNumber: 20 }, this),
      jsxDEV("div", { className: "gy-search", children: jsxDEV("div", { className: "gy-searchbox", children: [
        jsxDEV("span", { className: "gy-ico", "aria-hidden": "true", children: "⌕" }, void 0, false, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 3, columnNumber: 21 }, this),
        jsxDEV("input", { className: "gy-input", type: "search", value: q, placeholder: "Cari judul, judul asli, penulis, tag, atau tempel tautan 52shuku…", "aria-label": "Cari novel", onChange: (e) => onFilterChange(() => setQ(e.target.value)) }, void 0, false, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 3, columnNumber: 22 }, this),
        q ? jsxDEV("button", { type: "button", className: "gy-clear", onClick: () => onFilterChange(() => setQ("")), children: "Hapus" }, void 0, false, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 3, columnNumber: 23 }, this) : null
      ] }, void 0, true, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 3, columnNumber: 24 }, this) }, void 0, false, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 3, columnNumber: 25 }, this),
      jsxDEV("div", { className: "gy-filters", children: [
        jsxDEV("div", { className: "gy-frow", children: [
          jsxDEV("span", { className: "gy-flabel", children: "Aman" }, void 0, false, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 3, columnNumber: 26 }, this),
          jsxDEV("div", { className: "gy-chips", children: [
            jsxDEV("button", { type: "button", className: (safeBe ? "gy-chip on" : "gy-chip") + " gy-toggle", "aria-pressed": safeBe, onClick: () => onFilterChange(() => setSafeBe(!safeBe)), children: safeBe ? "✓ Bebas BE & Tragedi" : "Bebas BE & Tragedi" }, void 0, false, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 3, columnNumber: 27 }, this),
            jsxDEV("button", { type: "button", className: (safeAngst ? "gy-chip on" : "gy-chip") + " gy-toggle", "aria-pressed": safeAngst, onClick: () => onFilterChange(() => setSafeAngst(!safeAngst)), children: safeAngst ? "✓ Bebas Angst Berat" : "Bebas Angst Berat" }, void 0, false, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 3, columnNumber: 28 }, this),
            jsxDEV("button", { type: "button", className: "gy-chip gy-reset", onClick: resetFilters, children: "Reset filter" }, void 0, false, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 3, columnNumber: 29 }, this)
          ] }, void 0, true, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 3, columnNumber: 30 }, this)
        ] }, void 0, true, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 3, columnNumber: 31 }, this),
        jsxDEV("div", { className: "gy-frow", children: [
          jsxDEV("span", { className: "gy-flabel", children: "Mood" }, void 0, false, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 3, columnNumber: 32 }, this),
          jsxDEV("div", { className: "gy-chips", children: [
            jsxDEV("button", { type: "button", className: mood === "semua" ? "gy-chip on" : "gy-chip", "aria-pressed": mood === "semua", onClick: () => onFilterChange(() => setMood("semua")), children: "Semua Mood (" + fmt(moodCounts.semua) + ")" }, void 0, false, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 3, columnNumber: 33 }, this)
          ].concat(MOODS.map((m) => jsxDEV("button", { type: "button", className: mood === m.id ? "gy-chip on" : "gy-chip", "aria-pressed": mood === m.id, onClick: () => onFilterChange(() => setMood(m.id)), children: m.label + " (" + fmt(moodCounts[m.id] || 0) + ")" }, m.id, false, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 3, columnNumber: 34 }, this))) }, void 0, true, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 3, columnNumber: 35 }, this)
        ] }, void 0, true, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 3, columnNumber: 36 }, this),
        jsxDEV("div", { className: "gy-frow", children: [
          jsxDEV("span", { className: "gy-flabel", children: "Ending" }, void 0, false, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 3, columnNumber: 37 }, this),
          jsxDEV("div", { className: "gy-chips", children: ENDINGS.map((e) => jsxDEV("button", { type: "button", className: ending === e.id ? "gy-chip on" : "gy-chip", "aria-pressed": ending === e.id, onClick: () => onFilterChange(() => setEnding(e.id)), children: e.label + " (" + fmt(endingCounts[e.id] || 0) + ")" }, e.id, false, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 3, columnNumber: 38 }, this)) }, void 0, false, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 3, columnNumber: 39 }, this)
        ] }, void 0, true, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 3, columnNumber: 40 }, this),
        jsxDEV("div", { className: "gy-frow", children: [
          jsxDEV("span", { className: "gy-flabel", children: "Genre" }, void 0, false, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 3, columnNumber: 41 }, this),
          jsxDEV("select", { className: "gy-select", "aria-label": "Saring berdasarkan genre", value: genre, onChange: (e) => onFilterChange(() => setGenre(e.target.value)), children: GENRES.map((g) => jsxDEV("option", { value: g, children: g }, g, false, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 3, columnNumber: 42 }, this)) }, void 0, false, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 3, columnNumber: 43 }, this)
        ] }, void 0, true, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 3, columnNumber: 44 }, this),
        jsxDEV("div", { className: "gy-frow", children: [
          jsxDEV("span", { className: "gy-flabel", children: "Urut" }, void 0, false, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 3, columnNumber: 45 }, this),
          jsxDEV("select", { className: "gy-select", "aria-label": "Urutkan hasil", value: sort, onChange: (e) => onFilterChange(() => setSort(e.target.value)), children: SORTS.map((s) => jsxDEV("option", { value: s.id, children: s.label }, s.id, false, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 3, columnNumber: 46 }, this)) }, void 0, false, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 3, columnNumber: 47 }, this)
        ] }, void 0, true, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 3, columnNumber: 48 }, this)
      ] }, void 0, true, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 3, columnNumber: 49 }, this),
      jsxDEV("p", { className: "gy-count", children: (shuffled ? "Menampilkan " + displayed.length + " judul acak dari " + fmt(pool.length) + " judul yang cocok" : "Menampilkan " + displayed.length + " dari " + fmt(pool.length) + " judul yang cocok") + (safeBe && ending !== "be" ? " · BE disembunyikan" : "") + (safeAngst ? " · angst berat disembunyikan" : "") + (SYN_READY ? "" : " · menunggu sinopsis lengkap") }, void 0, false, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 3, columnNumber: 50 }, this),
      displayed.length === 0 ? jsxDEV("div", { className: "gy-empty", children: "Belum ada judul yang cocok. Coba longgarkan saringan, matikan mode aman, atau tekan Reset filter." }, void 0, false, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 3, columnNumber: 51 }, this) : jsxDEV("div", { className: "gy-grid", children: displayed.map((b, i) => jsxDEV(BookCard, { b, n: i + 1 }, b.id, false, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 3, columnNumber: 52 }, this)) }, void 0, false, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 3, columnNumber: 53 }, this),
      remaining > 0 ? jsxDEV("div", { className: "gy-more", children: [
        jsxDEV("button", { type: "button", className: "gy-tool", onClick: () => setLimit(limit + PAGE), children: "Tampilkan " + Math.min(PAGE, remaining) + " Berikutnya" }, void 0, false, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 3, columnNumber: 54 }, this),
        jsxDEV("button", { type: "button", className: "gy-tool", onClick: () => setLimit(ranked.length), children: "Tampilkan Semua (" + fmt(ranked.length) + ")" }, void 0, false, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 3, columnNumber: 55 }, this)
      ] }, void 0, true, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 3, columnNumber: 56 }, this) : null,
      shuffled ? jsxDEV("div", { className: "gy-more", children: jsxDEV("button", { type: "button", className: "gy-tool", onClick: () => setShuffleSeed(0), children: "Kembali ke urutan biasa" }, void 0, false, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 3, columnNumber: 57 }, this) }, void 0, false, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 3, columnNumber: 58 }, this) : null,
      jsxDEV("p", { className: "gy-note", children: "Mood dan sinyal ending dibaca dari tag, genre, dan sinopsis lengkap setiap novel. HE / Aman muncul jika ada sinyal akhir bahagia, manis, komedi, healing, atau ringan, selama tidak ada sinyal BE. Peringatan BE / Tragedi muncul jika ada sinyal BE, bad ending, sad ending, tragedi, tragis, atau akhir sedih. Jumlah suka dan halaman mengikuti catatan 52shuku." }, void 0, false, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 3, columnNumber: 59 }, this),
      jsxDEV("p", { className: "gy-foot", children: "Daftar Pustaka · Koleksi Baihe · Radar Mood & Ending" }, void 0, false, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 3, columnNumber: 60 }, this)
    ] }, void 0, true, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 3, columnNumber: 61 }, this)
  ] }, void 0, true, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 3, columnNumber: 62 }, this);
}

function App() {
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [synTick, setSynTick] = useState(0);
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
        if (alive) {
          setReady(true);
          setSynTick((n) => n + 1);
        }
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
      jsxDEV("style", { children: css }, void 0, false, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 4, columnNumber: 1 }, this),
      jsxDEV("div", { className: "gy-wrap", children: [
        jsxDEV("a", { className: "gy-back", href: HOME, target: "_top", children: "‹ Kembali ke Beranda Koleksi Baihe" }, void 0, false, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 4, columnNumber: 2 }, this),
        jsxDEV("div", { className: "gy-empty", children: failed ? "Data koleksi gagal dimuat. Coba muat ulang halaman." : "Memuat koleksi Baihe…" }, void 0, false, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 4, columnNumber: 3 }, this)
      ] }, void 0, true, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 4, columnNumber: 4 }, this)
    ] }, void 0, true, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 4, columnNumber: 5 }, this);
  }
  return jsxDEV(LoadedApp, { synTick }, void 0, false, { fileName: "radar-mood-ending.canvas.tsx", lineNumber: 4, columnNumber: 6 }, this);
}

export {
  App as default
};
