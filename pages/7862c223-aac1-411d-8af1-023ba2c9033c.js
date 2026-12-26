globalThis.__cursorCanvasSourceAnchors={"sourceFile":"source.canvas.tsx"};


const HOME = "../index.html";
const STORE = "";
const BATCH = 20;
const COVERS = ["#c2557f", "#7c6bd6", "#0f8a7a", "#d4762a", "#4f6fd8", "#b0446f", "#2f8f5b", "#a8558f"];
const GROUPS = [
  { triggers: ["pengrajin giok", "giok", "batu giok", "ukir giok"], terms: ["pengrajin giok", "batu giok", "giok", "ukir giok", "ukiran giok", "mengukir giok", "pengukir giok", "pengukir", "perhiasan giok", "judi batu"], core: ["pengrajin giok", "batu giok", "ukir giok", "ukiran giok", "mengukir giok", "pengukir giok", "pengukir", "perhiasan giok", "judi batu"] },
  { triggers: ["kaisar", "maharani", "kaisar wanita", "raja", "ratu"], terms: ["kaisar", "maharani", "kaisar wanita", "raja", "ratu", "permaisuri", "putri mahkota"], core: ["kaisar", "maharani", "kaisar wanita"] },
  { triggers: ["guru", "dosen", "pengajar", "profesor"], terms: ["guru", "dosen", "pengajar", "profesor", "wali kelas", "mentor", "tutor"] },
  { triggers: ["penangkap hantu", "pemburu hantu", "pengusir hantu", "pengusir setan", "metafisika", "eksorsis"], terms: ["penangkap hantu", "pemburu hantu", "pengusir hantu", "pengusir setan", "pendeta tao", "pendeta taois", "metafisika", "ahli feng shui", "feng shui", "peramal", "arwah", "eksorsis", "pengusir roh"], core: ["penangkap hantu", "pemburu hantu", "pengusir hantu", "pengusir setan", "pengusir roh", "eksorsis"] },
  { triggers: ["dokter", "tabib", "doktor"], terms: ["dokter", "tabib", "ahli bedah", "perawat", "psikiater", "forensik", "apoteker", "doktor"] },
  { triggers: ["koki", "juru masak", "chef", "kuliner"], terms: ["koki", "juru masak", "chef", "kuliner", "restoran", "kedai makanan", "toko kue", "memasak"] },
  { triggers: ["jenderal", "panglima", "komandan", "marsyal"], terms: ["jenderal", "panglima", "komandan", "marsyal", "ksatria", "prajurit"] },
  { triggers: ["detektif", "polisi", "penyelidik", "inspektur"], terms: ["detektif", "polisi", "penyelidik", "inspektur", "forensik", "kriminal"] },
  { triggers: ["pengacara", "hakim", "jaksa"], terms: ["pengacara", "hakim", "jaksa", "firma hukum", "pengadilan"] },
  { triggers: ["putri", "bangsawan", "tuan putri"], terms: ["putri", "bangsawan", "tuan putri", "bangsawan wanita", "keluarga bangsawan", "adipati", "ningrat", "bangsawan tinggi"], core: ["putri", "bangsawan", "tuan putri", "bangsawan wanita"] },
  { triggers: ["pengawal", "pembunuh bayaran", "pembunuh", "bodyguard"], terms: ["pengawal", "pengawal pribadi", "pembunuh bayaran", "pembunuh", "bodyguard", "mata-mata", "mata mata", "agen rahasia", "pembunuh sewaan"] },
  { triggers: ["sekretaris", "asisten"], terms: ["sekretaris", "asisten", "asisten pribadi", "manajer"] },
  { triggers: ["penulis", "novelis", "editor"], terms: ["penulis", "novelis", "editor", "penulis skenario", "penulis naskah", "komikus", "sastrawan"] },
  { triggers: ["pelukis", "desainer", "ilustrator", "fotografer"], terms: ["pelukis", "desainer", "perancang", "arsitek", "ilustrator", "fotografer", "pelukis potret"] },
  { triggers: ["sutradara", "produser"], terms: ["sutradara", "produser", "manajer artis", "penata kamera"] },
  { triggers: ["pedagang", "pemilik toko"], terms: ["pedagang", "pemilik toko", "penjaga toko", "toko bunga", "pemilik kafe", "kedai teh", "barista", "saudagar"] },
  { triggers: ["petani", "bertani", "berkebun"], terms: ["petani", "bertani", "berkebun", "ladang", "sawah", "perkebunan", "peternak"] },
  { triggers: ["kultivator", "pendeta"], terms: ["kultivator", "pendeta", "biksu", "biksuni", "tetua sekte", "ketua sekte", "pertapa"] },
  { triggers: ["penyihir", "vampir", "siluman"], terms: ["penyihir", "penyihir wanita", "vampir", "siluman", "siluman rubah", "iblis", "dukun"] },
  { triggers: ["forensik", "psikiater", "psikolog"], terms: ["forensik", "dokter forensik", "psikiater", "psikolog", "ahli bedah", "ahli patologi"] },
  { triggers: ["atlet", "esports", "olahragawan"], terms: ["atlet", "esports", "olahragawan", "gamer", "pemain pro", "pelatih", "pembalap", "petenis", "perenang"] },
  { triggers: ["pilot", "mecha"], terms: ["pilot", "mecha", "pilot mecha", "astronot", "pramugari", "antariksa"] },
  { triggers: ["reporter", "wartawan", "jurnalis"], terms: ["reporter", "wartawan", "jurnalis", "pembawa berita", "penyiar", "koresponden"] },
  { triggers: ["seniman", "pengrajin", "perajin"], terms: ["pengrajin", "seniman", "pelukis", "pematung", "kaligrafi", "keramik", "porselen", "sulam", "giok", "desainer", "arsitek", "penulis"] },
  { triggers: ["ceo", "bos", "pengusaha"], terms: ["ceo", "presiden direktur", "bos", "pengusaha", "pewaris", "konglomerat", "direktur"] },
  { triggers: ["aktris", "aktor", "idol", "idola", "penyanyi"], terms: ["aktris", "aktor", "idol", "idola", "penyanyi", "sutradara", "selebritas", "bintang film"] },
  { triggers: ["ilmuwan", "peneliti", "insinyur", "programmer"], terms: ["ilmuwan", "peneliti", "insinyur", "programmer", "profesor", "fisikawan"] }
];
const ROLES = [
  { id: "kaisar", label: "Kaisar / Maharani", emo: "\u{1F451}", query: "kaisar" },
  { id: "jenderal", label: "Jenderal / Panglima", emo: "\u2694\uFE0F", query: "jenderal" },
  { id: "guru", label: "Guru / Dosen", emo: "\u{1F4DA}", query: "guru" },
  { id: "hantu", label: "Penangkap Hantu / Metafisika", emo: "\u{1F47B}", query: "penangkap hantu" },
  { id: "giok", label: "Pengrajin / Giok / Seniman", emo: "\u{1F48E}", query: "pengrajin giok" },
  { id: "dokter", label: "Dokter / Tabib", emo: "\u{1FA7A}", query: "dokter" },
  { id: "koki", label: "Koki / Kuliner", emo: "\u{1F373}", query: "koki" },
  { id: "detektif", label: "Detektif / Polisi", emo: "\u{1F50E}", query: "detektif" },
  { id: "pengacara", label: "Pengacara / Hakim", emo: "\u2696\uFE0F", query: "pengacara" },
  { id: "ceo", label: "CEO / Bos", emo: "\u{1F4BC}", query: "ceo" },
  { id: "aktris", label: "Aktris / Idol", emo: "\u{1F3AC}", query: "aktris" },
  { id: "ilmuwan", label: "Ilmuwan / Peneliti", emo: "\u{1F52C}", query: "ilmuwan" },
  { id: "putri", label: "Putri / Bangsawan", emo: "\u{1F478}", query: "putri" },
  { id: "pengawal", label: "Pengawal / Pembunuh Bayaran", emo: "\u{1F6E1}\uFE0F", query: "pengawal" },
  { id: "sekretaris", label: "Sekretaris / Asisten", emo: "\u{1F5C2}\uFE0F", query: "sekretaris" },
  { id: "penulis", label: "Penulis / Editor", emo: "\u270D\uFE0F", query: "penulis" },
  { id: "pelukis", label: "Pelukis / Desainer", emo: "\u{1F3A8}", query: "pelukis" },
  { id: "sutradara", label: "Sutradara / Produser", emo: "\u{1F3A5}", query: "sutradara" },
  { id: "pedagang", label: "Pedagang / Pemilik Toko", emo: "\u{1F6CD}\uFE0F", query: "pedagang" },
  { id: "petani", label: "Petani / Berkebun", emo: "\u{1F33E}", query: "petani" },
  { id: "kultivator", label: "Kultivator / Pendeta", emo: "\u{1F9D8}", query: "kultivator" },
  { id: "penyihir", label: "Penyihir / Siluman", emo: "\u{1F9D9}", query: "penyihir" },
  { id: "forensik", label: "Forensik / Psikiater", emo: "\u{1F9EA}", query: "forensik" },
  { id: "atlet", label: "Atlet / Esports", emo: "\u{1F3C5}", query: "atlet" },
  { id: "pilot", label: "Pilot / Mecha", emo: "\u2708\uFE0F", query: "pilot" },
  { id: "reporter", label: "Reporter / Wartawan", emo: "\u{1F4F0}", query: "reporter" }
];
const LATARS = [
  { id: "semua", label: "Semua Latar", emo: "\u{1F5FA}\uFE0F" },
  { id: "modern", label: "Modern", emo: "\u{1F3D9}\uFE0F" },
  { id: "kuno", label: "Kuno / Kerajaan", emo: "\u{1F3EF}" },
  { id: "xianxia", label: "Kultivasi / Xianxia", emo: "\u{1F5E1}\uFE0F" },
  { id: "sci", label: "Futuristik / Sci-Fi", emo: "\u{1F680}" },
  { id: "republik", label: "Republik / Era 70\u201380an", emo: "\u{1F4FB}" }
];
const MODERN_TAGS = ["Modern", "Modern Dunia Alternatif"];
const MODERN_GENRES = ["Modern", "Romansa Modern", "Kampus", "Sekolah", "Kampus & Sekolah", "Kampus & Masa Muda", "CEO & Dunia Kerja", "CEO", "Dunia Kerja", "Kantor", "CEO / Kantor", "Dunia Hiburan", "Modern / Entertainment", "Aktris & Film", "Aktris", "Entertainment / Idola", "Idola", "Kota", "Kehidupan Kota", "Romansa Muda", "Masa Muda", "Modern / Slice of Life", "Keluarga Kaya"];
const KUNO_TAGS = ["Kuno / Kerajaan", "Novel Kuno", "Kuno Dunia Alternatif", "Sejarah Alternatif", "Drama Sejarah"];
const KUNO_GENRES = ["Sejarah", "Istana & Kerajaan", "Istana", "Kerajaan", "Historical / Istana", "Putri & Bangsawan", "Kuno", "Peperangan & Jenderal", "Jenderal"];
const XIAN_TAGS = ["Kultivasi / Xianxia", "Wuxia / Persilatan", "Wuxia"];
const XIAN_GENRES = ["Kultivasi & Xianxia", "Kultivasi", "Xianxia", "Xianxia / Kultivasi", "Wuxia & Persilatan", "Dunia Persilatan", "Fantasi & Kultivasi", "Fantasi / Kultivasi"];
const REP_TAGS = ["Era Republik Tiongkok", "Era republik", "Era 80-an", "Era 70-an"];
const SCI_TAGS = ["Sci-Fi / Antarbintang", "Kiamat & Sci-Fi", "Petualangan antarbintang", "Era antarbintang"];
const SCI_GENRES = ["Sci-Fi", "Antarbintang", "Interstellar / Militer", "Siberpunk", "Mecha", "Dunia Masa Depan", "Misteri / Sci-Fi", "Robot", "Gim Holografik"];
const CSS = `
.ps-root{--bg:#ffffff;--ink:#1f2933;--card:#ffffff;--hero2:#ffffff;--heroB:#f3d6e2;--title:#5a2340;--sub:#4b5a63;--statB:#f0dde6;--accent:#b0446f;--muted:#5b6b73;--sbB:#f0cddd;--sbBg:#fffafb;--clearBg:#fbeaf1;--toolB:#ecd9e2;--secB:#eee1e7;--chipBg:#ffffff;--chipInk:#5b4a53;--soft:#fdf6f9;--line:#f1e4ea;--foot:#8a979c;--teal:#0f7f78;--tealBg:#e6f6f3;--rose:#b0446f;--roseBg:#fbeaf1;--shadow:rgba(90,35,64,0.06);--mark:#fbd5e4;--markInk:#5a2340;background:var(--bg);color:var(--ink);min-height:100vh;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Noto Sans",sans-serif;-webkit-text-size-adjust:100%;overflow-x:hidden}
.ps-root.ps-dark{--bg:BG;--ink:INK;--card:CARD;--hero2:BG;--heroB:color-mix(in srgb,#c2557f 38%,BG);--title:color-mix(in srgb,#f6c6d8 80%,INK);--sub:SUB;--statB:BORDER;--accent:#f09bbb;--muted:SUB;--sbB:color-mix(in srgb,#c2557f 42%,BG);--sbBg:SUBTLE;--clearBg:color-mix(in srgb,#c2557f 20%,BG);--toolB:BORDER;--secB:BORDER;--chipBg:SUBTLE;--chipInk:SUB;--soft:SUBTLE;--line:BORDER;--foot:SUB;--teal:#4fd1c5;--tealBg:color-mix(in srgb,#0f9d94 20%,BG);--rose:#f09bbb;--roseBg:color-mix(in srgb,#c2557f 20%,BG);--shadow:rgba(0,0,0,0.3);--mark:color-mix(in srgb,#c2557f 45%,BG);--markInk:INK}
.ps-root *{box-sizing:border-box}
.ps-wrap{max-width:860px;margin:0 auto;padding:16px 14px 48px}
.ps-hero{border-radius:20px;padding:22px 20px 20px;background:linear-gradient(135deg,#fdeef4 0%,var(--hero2) 55%,#e6faf7 100%);border:1px solid var(--heroB);box-shadow:0 6px 20px rgba(194,85,127,0.08)}
.ps-dark .ps-hero{background:linear-gradient(135deg,color-mix(in srgb,#c2557f 20%,BG) 0%,BG 55%,color-mix(in srgb,#0f9d94 14%,BG) 100%)}
.ps-kicker{font-size:12px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:#c2557f}
.ps-dark .ps-kicker{color:#f09bbb}
.ps-title{margin:4px 0 6px;font-size:27px;line-height:1.18;font-weight:900;color:var(--title)}
.ps-sub{margin:0;font-size:14.5px;line-height:1.55;color:var(--sub)}
.ps-stats{display:flex;gap:8px;margin-top:14px;flex-wrap:wrap}
.ps-stat{flex:1 1 90px;background:var(--card);border:1px solid var(--statB);border-radius:14px;padding:10px 12px}
.ps-stat b{display:block;font-size:21px;font-weight:900;color:var(--accent)}
.ps-stat span{font-size:12.5px;color:var(--muted)}
.ps-back{display:inline-flex;align-items:center;gap:6px;margin:12px 2px 0;font-size:13.5px;font-weight:700;color:var(--accent);text-decoration:none}
.ps-panel{margin-top:14px;border:1px solid var(--secB);border-radius:18px;background:var(--card);padding:14px 12px 6px;box-shadow:0 2px 10px var(--shadow)}
.ps-block{padding:0 0 12px;margin:0 0 12px;border-bottom:1px dashed var(--line)}
.ps-block:last-child{border-bottom:0;margin-bottom:4px}
.ps-label{display:flex;align-items:baseline;justify-content:space-between;gap:8px;flex-wrap:wrap;margin:0 2px 8px;font-size:13px;font-weight:800;color:var(--title);letter-spacing:.01em}
.ps-label small{font-weight:600;color:var(--muted);font-size:12px}
.ps-label .ps-reset{margin-left:auto}
.ps-searchbox{display:flex;align-items:center;gap:8px;flex-wrap:nowrap;border:2px solid var(--sbB);border-radius:16px;padding:0 6px 0 14px;background:var(--sbBg);box-shadow:0 3px 12px rgba(194,85,127,0.07)}
.ps-searchbox:focus-within{border-color:#c2557f}
.ps-ico{font-size:20px;line-height:1;color:#c2557f;flex:none}
.ps-input{flex:1 1 auto;border:0;outline:0;background:transparent;font-size:16px;padding:13px 0;color:var(--ink);min-width:0;font-family:inherit}
.ps-input::-webkit-search-cancel-button{display:none}
.ps-clear{flex:none;width:34px;height:34px;border:0;border-radius:50%;background:var(--clearBg);color:var(--accent);font-size:20px;line-height:1;font-weight:700;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;padding:0;font-family:inherit}
.ps-synrow{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:10px}
.ps-toggle{display:inline-flex;align-items:center;gap:8px;border:1px solid var(--toolB);background:#ffffff;color:var(--chipInk);font:inherit;font-size:13px;font-weight:700;border-radius:999px;padding:7px 12px;cursor:pointer;line-height:1.3;min-height:36px;max-width:100%}
.ps-dark .ps-toggle{background:var(--chipBg)}
.ps-toggle .sw{flex:none;width:34px;height:20px;border-radius:999px;background:#d9c7cf;position:relative;transition:background .15s}
.ps-toggle .sw::after{content:"";position:absolute;top:2px;left:2px;width:16px;height:16px;border-radius:50%;background:#ffffff;transition:left .15s}
.ps-toggle.on .sw{background:#b0446f}
.ps-toggle.on .sw::after{left:16px}
.ps-toggle.fav.on{border-color:#b0446f;color:#b0446f}
.ps-dark .ps-toggle.fav.on{color:#f09bbb}
.ps-padanan{margin:8px 2px 0;font-size:12.5px;line-height:1.5;color:var(--muted);overflow-wrap:anywhere}
.ps-padanan b{color:var(--accent)}
.ps-pills{display:flex;flex-wrap:wrap;gap:6px}
.ps-chip{display:inline-flex;align-items:center;gap:6px;white-space:nowrap;border:1px solid var(--toolB);background:#ffffff;color:var(--chipInk);font:inherit;font-size:13px;font-weight:700;border-radius:999px;padding:7px 12px;cursor:pointer;line-height:1.3;min-height:36px;max-width:100%}
.ps-dark .ps-chip{background:var(--chipBg)}
.ps-chip .emo{font-size:15px;line-height:1}
.ps-chip .cnt{font-size:11.5px;font-weight:800;border-radius:999px;padding:1px 7px;background:#fbeaf1;color:#b0446f}
.ps-chip.latar .cnt{background:#eef1fb;color:#3d4a8a}
.ps-chip.page .cnt{background:#fff6ea;color:#9a6230}
.ps-chip.role.on{background:#b0446f;border-color:#b0446f;color:#fff}
.ps-chip.latar.on{background:#4656a3;border-color:#4656a3;color:#fff}
.ps-chip.page.on{background:#b8752e;border-color:#b8752e;color:#fff}
.ps-chip.sort.on{background:#b0446f;border-color:#b0446f;color:#fff}
.ps-chip.on .cnt{background:rgba(255,255,255,.22);color:#fff}
.ps-dark .ps-chip.latar.on{background:#5c6bc0;border-color:#5c6bc0;color:#fff}
.ps-dark .ps-chip.page.on{background:#c4843a;border-color:#c4843a;color:#fff}
.ps-dark .ps-chip.role.on,.ps-dark .ps-chip.sort.on{background:#c2557f;border-color:#c2557f}
.ps-reset{border:1.5px solid var(--accent);background:transparent;color:var(--accent);font:inherit;font-size:13px;font-weight:800;border-radius:999px;padding:7px 13px;cursor:pointer;min-height:36px}
.ps-summary{position:sticky;top:0;z-index:5;margin:14px 0 10px;padding:10px 12px;border-radius:14px;background:var(--roseBg);border:1px solid var(--statB);color:var(--ink);font-size:14px;line-height:1.5;overflow-wrap:anywhere}
.ps-summary b{color:var(--accent);font-weight:900}
.ps-summary .crit{color:var(--sub)}
.ps-grid{display:flex;flex-direction:column;gap:12px}
.ps-card{border:1px solid var(--secB);border-left:5px solid var(--acc);border-radius:18px;background:var(--card);padding:14px 14px 12px;box-shadow:0 2px 10px var(--shadow);display:flex;flex-direction:column;gap:8px;min-width:0}
.ps-top{display:flex;align-items:flex-start;gap:10px}
.ps-book{flex:none;width:38px;height:50px;border-radius:5px 9px 9px 5px;display:flex;align-items:center;justify-content:center;color:#ffffff;font-weight:900;font-size:17px;box-shadow:inset 4px 0 0 rgba(0,0,0,0.14)}
.ps-h{flex:1;min-width:0}
.ps-t{margin:0;font-size:16.5px;font-weight:800;line-height:1.3;color:var(--title);word-break:normal;overflow-wrap:break-word}
.ps-o{margin-top:2px;font-size:12.5px;color:var(--muted);line-height:1.4;overflow-wrap:anywhere}
.ps-pages{flex:none;align-self:flex-start;font-size:12.5px;font-weight:900;color:#ffffff;background:#0f7a70;border-radius:999px;padding:5px 10px;white-space:nowrap;line-height:1.3}
.ps-pages.none{color:var(--muted);background:var(--soft);border:1px solid var(--line);font-weight:700}
.ps-a{font-size:13px;color:var(--sub);overflow-wrap:anywhere}
.ps-a b{font-weight:700;color:var(--ink)}
.ps-badges{display:flex;flex-wrap:wrap;gap:6px}
.ps-b{font-size:11.5px;font-weight:800;border-radius:999px;padding:3px 9px;line-height:1.4}
.ps-b-done{color:var(--teal);background:var(--tealBg)}
.ps-b-genre{color:var(--rose);background:var(--roseBg)}
.ps-b-fav{color:#ffffff;background:#c2557f}
.ps-b-like{color:#9a5b00;background:#fff3dc}
.ps-dark .ps-b-like{color:#ffd28a;background:color-mix(in srgb,#d4762a 25%,BG)}
.ps-b-era{color:#3d4a8a;background:#eef1fb}
.ps-dark .ps-b-era{color:#b9c2ff;background:color-mix(in srgb,#4f6fd8 25%,BG)}
.ps-b-hit{color:#8a3b63;background:#fff0f6;border:1px dashed #e7b3c9}
.ps-dark .ps-b-hit{color:#f6c6d8;background:color-mix(in srgb,#c2557f 18%,BG)}
.ps-shelves{display:flex;flex-wrap:wrap;gap:6px;align-items:flex-start}
.ps-shelf{display:inline-block;font-size:12.5px;font-weight:700;color:var(--accent);text-decoration:none;border:1px solid var(--toolB);border-radius:14px;padding:5px 10px;background:var(--soft);max-width:100%;overflow-wrap:anywhere;line-height:1.35}
.ps-syn{margin:0;font-size:14px;line-height:1.6;color:var(--ink);white-space:pre-line;overflow-wrap:anywhere}
.ps-synlbl{font-size:11.5px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);margin-bottom:4px}
.ps-snip{margin:0;padding:9px 11px;border-radius:12px;background:var(--soft);border:1px solid var(--line);font-size:14px;line-height:1.6;color:var(--ink);overflow-wrap:anywhere}
.ps-mark{background:var(--mark);color:var(--markInk);border-radius:4px;padding:0 2px;font-weight:700}
.ps-more-syn{align-self:flex-start;border:0;background:transparent;color:var(--accent);font:inherit;font-size:13px;font-weight:800;padding:2px 0;cursor:pointer}
.ps-cardactions{display:flex;flex-wrap:wrap;gap:6px;margin-top:2px}
.ps-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;border:1px solid #0f7a70;background:#0f7a70;color:#ffffff;font:inherit;font-size:13px;font-weight:800;border-radius:12px;padding:9px 12px;text-decoration:none;cursor:pointer;min-height:38px}
.ps-empty{padding:22px 14px;text-align:center;color:var(--muted);font-size:14.5px;border:1px dashed var(--toolB);border-radius:16px;margin-top:8px;line-height:1.5}
.ps-more{display:flex;justify-content:center;margin:14px 0 4px}
.ps-morebtn{border:0;background:#b0446f;color:#ffffff;font:inherit;font-size:14px;font-weight:800;border-radius:14px;padding:12px 18px;cursor:pointer}
.ps-note{margin:10px 2px 0;font-size:12.5px;line-height:1.5;color:var(--muted)}
.ps-foot{margin-top:22px;text-align:center;font-size:12.5px;color:var(--foot)}
`;
let TAGS = [];
let SHELVES = [];
let STATUSES = [];
let BOOKS = [];
let SYN_TOTAL = 0;
function norm(s) {
  return (s || "").toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, " ").trim();
}
function fmt(n) {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}
function coverColor(s) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = h * 31 + s.charCodeAt(i) >>> 0;
  return COVERS[h % COVERS.length];
}
function initial(s) {
  const m = (s || "").replace(/^[^0-9A-Za-z\u00c0-\u024f\u3400-\u9fff]+/, "");
  return (m.charAt(0) || "?").toUpperCase();
}
function hostLabel(u) {
  if (u.indexOf("52shuku.net") >= 0) return "Baca di 52shuku \u2197";
  if (u.indexOf("novelupdates.com") >= 0) return "Lihat di NovelUpdates \u2197";
  if (u.indexOf("jjwxc.net") >= 0) return "Baca di JJWXC \u2197";
  return "Baca terjemahan \u2197";
}
function isWordCode(c) {
  return c >= 48 && c <= 57 || c >= 97 && c <= 122 || c >= 192 && c <= 591;
}
function findTerm(hay, term) {
  if (!term || !hay) return -1;
  let from = 0;
  while (from <= hay.length) {
    const i = hay.indexOf(term, from);
    if (i < 0) return -1;
    const b = i > 0 ? hay.charCodeAt(i - 1) : 0;
    const a = i + term.length < hay.length ? hay.charCodeAt(i + term.length) : 0;
    const startOk = !isWordCode(term.charCodeAt(0)) || !isWordCode(b);
    const endOk = !isWordCode(term.charCodeAt(term.length - 1)) || !isWordCode(a);
    if (startOk && endOk) return i;
    from = i + 1;
  }
  return -1;
}
function erasOf(b) {
  const names = b.tg.map((t) => TAGS[t] || "");
  const title = ((b.t || "") + " " + (b.o || "")).toLowerCase();
  const orig = b.o || "";
  const out = [];
  const hasTag = (arr) => arr.some((x) => names.indexOf(x) >= 0);
  if (hasTag(MODERN_TAGS) || MODERN_GENRES.indexOf(b.g) >= 0 || /现代|都市/.test(orig)) out.push("modern");
  if (hasTag(KUNO_TAGS) || KUNO_GENRES.indexOf(b.g) >= 0 || /古代|宫廷/.test(orig)) out.push("kuno");
  if (hasTag(XIAN_TAGS) || XIAN_GENRES.indexOf(b.g) >= 0 || /修仙|仙侠|修真/.test(orig)) out.push("xianxia");
  if (hasTag(REP_TAGS) || /民国|年代文|七零|八零|九零/.test(orig) || /republik|80-an|70-an|90-an/.test(title)) out.push("republik");
  if (hasTag(SCI_TAGS) || SCI_GENRES.indexOf(b.g) >= 0 || /星际|赛博|机甲/.test(orig)) out.push("sci");
  return out;
}
async function fetchGzJson(url) {
  const res = await fetch(url, { mode: "cors" });
  if (!res.ok) return null;
  if (typeof DecompressionStream === "function" && res.body) {
    try {
      const ds = new DecompressionStream("gzip");
      const text = await new Response(res.body.pipeThrough(ds)).text();
      return JSON.parse(text);
    } catch (e) {
      return null;
    }
  }
  return null;
}
async function loadFilterIndex() {
  return await fetchGzJson("../data/filter-index.json.gz");
}
async function loadFullSynopses() {
  return await fetchGzJson("../data/synopses.json.gz");
}
function prepare(d, synData) {
  TAGS = d.tags || [];
  SHELVES = d.shelves || [];
  STATUSES = d.statuses || ["Tamat", "Berlanjut", "Dihentikan"];
  const authors = d.authors || [];
  const genres = d.genres || [];
  const byId = synData && (synData.byId || synData) || {};
  SYN_TOTAL = Object.keys(byId).length;
  const seen = {};
  const mk = (b) => {
    b.titleN = norm([b.t, b.o, b.alt.join(" ")].join("  "));
    b.metaN = norm([b.a, b.g, b.tg.map((x) => TAGS[x]).join(" ")].join("  "));
    b.syn = typeof byId[b.sid] === "string" ? byId[b.sid] : "";
    b.synL = b.syn.toLowerCase();
    b.synN = norm(b.syn);
    b.era = erasOf(b);
    return b;
  };
  BOOKS = (d.books || []).map((r, i) => {
    const ex = r[13] || {};
    const alt = ex.alt || [];
    const tg = r[8] || [];
    const p = r[4] || 0;
    const c = ex.c || 0;
    const sid = r[11] || "";
    if (sid) seen[sid] = true;
    return mk({
      i,
      t: r[0] || "",
      o: r[1] || "",
      a: authors[r[2]] || "",
      g: genres[r[3]] || "",
      p,
      c,
      l: r[5] || 0,
      f: r[6] || 0,
      st: r[7] || 0,
      tg,
      sh: r[9] || [],
      u: r[10] || "",
      sid,
      alt,
      len: p || c,
      era: [],
      titleN: "",
      metaN: "",
      syn: "",
      synN: "",
      synL: "",
      roleMask: 0
    });
  });
  for (const sid of Object.keys(byId)) {
    if (seen[sid]) continue;
    const syn = String(byId[sid] || "");
    const first = syn.split(/\n/)[0].replace(/\s+/g, " ").trim();
    const t = first.length > 70 ? first.slice(0, 70).replace(/\s+\S*$/, "") + "\u2026" : first || "Sinopsis tanpa judul";
    BOOKS.push(mk({
      i: BOOKS.length,
      t,
      o: "",
      a: "",
      g: "",
      p: 0,
      c: 0,
      l: 0,
      f: 0,
      st: 0,
      tg: [],
      sh: [],
      u: "",
      sid,
      alt: [],
      len: 0,
      era: [],
      titleN: "",
      metaN: "",
      syn: "",
      synN: "",
      synL: "",
      roleMask: 0
    }));
  }
  HIT_CACHE.clear();
  computeRoleMasks();
}
function buildQuery(raw, expand) {
  const phrase = norm(raw);
  const words = phrase.split(" ").filter(Boolean);
  let group = null;
  if (expand && phrase) {
    group = GROUPS.find((g) => g.triggers.indexOf(phrase) >= 0) || null;
    if (!group) group = GROUPS.find((g) => g.terms.indexOf(phrase) >= 0) || null;
  }
  const terms = [];
  if (phrase) terms.push(phrase);
  if (group) for (const t of group.terms) {
    const n = norm(t);
    if (terms.indexOf(n) < 0) terms.push(n);
  }
  return { raw, phrase, words, expand, group, terms };
}
function evalBook(b, q) {
  if (!q.phrase) return { b, score: 0, terms: [], synPos: -1, where: "" };
  const matched = [];
  let score = 0;
  let synPos = -1;
  let where = "";
  const exactTitle = findTerm(b.titleN, q.phrase) >= 0;
  const exactSyn = findTerm(b.synN, q.phrase);
  const exactMeta = findTerm(b.metaN, q.phrase) >= 0;
  if (q.group) {
    if (exactTitle) {
      score += 1e3;
      where = "judul";
    }
    if (exactSyn >= 0) {
      score += 520 + (exactSyn < 300 ? 140 : exactSyn < 700 ? 60 : 0);
      if (!where) where = "sinopsis";
    }
    if (exactMeta) {
      score += 300;
      if (!where) where = "tag";
    }
    if (exactTitle || exactSyn >= 0 || exactMeta) matched.push(q.phrase);
    let synHits = 0;
    let craft = false;
    const core = q.group.core || null;
    for (const t of q.terms) {
      if (t === q.phrase) continue;
      const inTitle = findTerm(b.titleN, t) >= 0;
      const inMeta = findTerm(b.metaN, t) >= 0;
      const sp = findTerm(b.synN, t);
      const w = !core || core.indexOf(t) >= 0 ? 1 : 0.45;
      if (inTitle) {
        score += 420 * w;
        if (!where) where = "judul";
      }
      if (inMeta) {
        score += 200 * w;
        if (!where) where = "tag";
      }
      if (sp >= 0) {
        synHits += 1;
        score += synHits === 1 ? (220 + (sp < 300 ? 90 : sp < 700 ? 40 : 0)) * w : 25;
        if (!where) where = "sinopsis";
      }
      if (inTitle || inMeta || sp >= 0) {
        matched.push(t);
        if (q.phrase.indexOf("giok") >= 0 && /ukir|pengukir|pengrajin|pahat/.test(t)) craft = true;
      }
    }
    if (q.phrase.indexOf("giok") >= 0 && !craft) {
      const near = NEAR_GIOK;
      if (near.test(b.synN) || near.test(b.titleN)) {
        score += 380;
        craft = true;
      }
    }
    if (craft) score += 200;
    if (!matched.length) return null;
    if (exactSyn >= 0) synPos = exactSyn;
  } else {
    const phraseHit = exactTitle || exactSyn >= 0 || exactMeta;
    if (q.expand && q.words.length > 1 && !phraseHit) {
      const all = q.words.every((w) => findTerm(b.titleN, w) >= 0 || findTerm(b.synN, w) >= 0 || findTerm(b.metaN, w) >= 0);
      if (!all) return null;
      for (const w of q.words) matched.push(w);
      score += 120;
      if (q.words.some((w) => findTerm(b.titleN, w) >= 0)) {
        score += 200;
        where = "judul";
      }
      if (q.words.some((w) => findTerm(b.synN, w) >= 0)) {
        if (!where) where = "sinopsis";
      }
    } else {
      if (!phraseHit) return null;
      matched.push(q.phrase);
      if (exactTitle) {
        score += 1e3;
        where = "judul";
      }
      if (exactSyn >= 0) {
        score += 520 + (exactSyn < 300 ? 140 : exactSyn < 700 ? 60 : 0);
        if (!where) where = "sinopsis";
        synPos = exactSyn;
      }
      if (exactMeta) {
        score += 300;
        if (!where) where = "tag";
      }
    }
  }
  return { b, score, terms: matched, synPos, where };
}
const NEAR_GIOK = /(pengukir|pengrajin|perajin)( \w+){0,2} giok|giok[^.]{0,30}(pengukir|pengrajin|perajin)|profesi( \w+){0,3} (ukir|mengukir)|pekerjaan( \w+){0,3} (ukir|mengukir)/;
function computeRoleMasks() {
  const qs = ROLES.map((r) => buildQuery(r.query, true));
  for (const b of BOOKS) {
    let m = 0;
    for (let k = 0; k < qs.length; k++) {
      if (evalBook(b, qs[k])) m |= 1 << k;
    }
    b.roleMask = m;
  }
}
const HIT_CACHE = new Map();
function hitsFor(query) {
  const key = (query.expand ? "1|" : "0|") + query.phrase;
  const cached = HIT_CACHE.get(key);
  if (cached) return cached;
  const out = [];
  for (const b of BOOKS) {
    const h = evalBook(b, query);
    if (h) out.push(h);
  }
  if (HIT_CACHE.size > 60) HIT_CACHE.clear();
  HIT_CACHE.set(key, out);
  return out;
}
function useThemeCss() {
  const theme = useGrokTheme();
  const css = CSS.replace(/BG/g, theme.bg.base).replace(/INK/g, theme.text.primary).replace(/CARD/g, theme.bg.elevated).replace(/SUBTLE/g, theme.bg.subtle).replace(/SUB\b/g, theme.text.secondary).replace(/BORDER/g, theme.border.default);
  return { dark: theme.kind === "dark", css };
}
function highlight(text, terms) {
  if (!terms.length || !text) return [text];
  const low = text.toLowerCase();
  const spans = [];
  const sorted = terms.slice().sort((x, y) => y.length - x.length);
  for (const t of sorted) {
    let from = 0;
    while (from <= low.length) {
      const i = findTermFrom(low, t, from);
      if (i < 0) break;
      spans.push([i, i + t.length]);
      from = i + Math.max(1, t.length);
    }
  }
  if (!spans.length) return [text];
  spans.sort((x, y) => x[0] - y[0] || y[1] - x[1]);
  const merged = [];
  for (const s of spans) {
    const last = merged[merged.length - 1];
    if (last && s[0] <= last[1]) last[1] = Math.max(last[1], s[1]);
    else merged.push([s[0], s[1]]);
  }
  const out = [];
  let cur = 0;
  merged.forEach((s, k) => {
    if (s[0] > cur) out.push(text.slice(cur, s[0]));
    out.push(jsxDEV("mark", { className: "ps-mark", children: text.slice(s[0], s[1]) }, k, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 462,
      columnNumber: 14
    }, this));
    cur = s[1];
  });
  if (cur < text.length) out.push(text.slice(cur));
  return out;
}
function findTermFrom(hay, term, from) {
  if (!term) return -1;
  while (from <= hay.length) {
    const i = hay.indexOf(term, from);
    if (i < 0) return -1;
    const b = i > 0 ? hay.charCodeAt(i - 1) : 0;
    const a = i + term.length < hay.length ? hay.charCodeAt(i + term.length) : 0;
    const startOk = !isWordCode(term.charCodeAt(0)) || !isWordCode(b);
    const endOk = !isWordCode(term.charCodeAt(term.length - 1)) || !isWordCode(a);
    if (startOk && endOk) return i;
    from = i + 1;
  }
  return -1;
}
function firstHitInOriginal(b, terms) {
  let best = -1;
  const sorted = terms.slice().sort((x, y) => y.length - x.length);
  for (const t of sorted) {
    const i = findTerm(b.synL, t);
    if (i >= 0 && (best < 0 || i < best)) best = i;
  }
  return best;
}
function snippetOf(b, terms) {
  const syn = b.syn;
  if (!syn) return null;
  const pos = firstHitInOriginal(b, terms);
  if (pos < 0) {
    const t = syn.replace(/\s+/g, " ").trim();
    return { text: t.length > 260 ? t.slice(0, 260).replace(/\s+\S*$/, "") : t, lead: false, tail: t.length > 260 };
  }
  let start = Math.max(0, pos - 110);
  let end = Math.min(syn.length, pos + 230);
  if (start > 0) {
    const sp = syn.indexOf(" ", start);
    if (sp >= 0 && sp < pos) start = sp + 1;
  }
  if (end < syn.length) {
    const sp = syn.lastIndexOf(" ", end);
    if (sp > pos) end = sp;
  }
  return { text: syn.slice(start, end).replace(/\s+/g, " ").trim(), lead: start > 0, tail: end < syn.length };
}
function SearchBox(props) {
  const ref = useRef(null);
  return jsxDEV("div", { className: "ps-searchbox", children: [
    jsxDEV("span", { className: "ps-ico", "aria-hidden": "true", children: "\u2315" }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 510,
      columnNumber: 7
    }, this),
    jsxDEV(
      "input",
      {
        ref,
        className: "ps-input",
        type: "search",
        inputMode: "search",
        autoComplete: "off",
        autoCorrect: "off",
        spellCheck: false,
        "aria-label": "Cari profesi, peran, atau isi sinopsis",
        placeholder: "mis. pengrajin giok, kaisar, guru, penangkap hantu\u2026",
        value: props.value,
        onChange: (e) => props.onChange(e.target.value),
        onKeyDown: (e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            e.target.blur();
          }
        }
      },
      void 0,
      false,
      {
        fileName: "source.canvas.tsx",
        lineNumber: 511,
        columnNumber: 7
      },
      this
    ),
    props.value ? jsxDEV("button", { type: "button", className: "ps-clear", "aria-label": "Hapus teks", onClick: () => {
      props.onChange("");
      if (ref.current) ref.current.focus();
    }, children: "\xD7" }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 526,
      columnNumber: 9
    }, this) : null
  ] }, void 0, true, {
    fileName: "source.canvas.tsx",
    lineNumber: 509,
    columnNumber: 5
  }, this);
}
const PRESETS = [["all", "Semua"], ["1-100", "1\u2013100"], ["100-200", "100\u2013200"], ["200+", "200+"], ["300+", "300+"], ["500+", "500+"]];
const SORTS = [["relevan", "Paling Relevan"], ["tebal", "Paling Tebal"], ["pendek", "Paling Pendek"]];
function LoadedApp() {
  const { dark, css } = useThemeCss();
  const [input, setInput] = useState("");
  const [q, setQ] = useState("");
  const [expand, setExpand] = useState(true);
  const [latar, setLatar] = useState([]);
  const [preset, setPreset] = useState("all");
  const [preferFav, setPreferFav] = useState(false);
  const [sort, setSort] = useState("relevan");
  const [limit, setLimit] = useState(BATCH);
  const [openSyn, setOpenSyn] = useState({});
  useEffect(() => {
    const t = setTimeout(() => setQ(input), 200);
    return () => clearTimeout(t);
  }, [input]);
  useEffect(() => {
    setLimit(BATCH);
  }, [q]);
  const query = useMemo(() => buildQuery(q, expand), [q, expand]);
  const range = useMemo(() => {
    if (preset === "1-100") return [1, 100];
    if (preset === "100-200") return [100, 200];
    if (preset === "200+") return [200, Infinity];
    if (preset === "300+") return [300, Infinity];
    if (preset === "500+") return [500, Infinity];
    return [0, Infinity];
  }, [preset]);
  function passesLen(b) {
    if (preset === "all") return true;
    return b.len > 0 && b.len >= range[0] && b.len <= range[1];
  }
  function passesLatar(b) {
    if (!latar.length) return true;
    return latar.some((id) => b.era.indexOf(id) >= 0);
  }
  const hits = useMemo(() => hitsFor(query), [query]);
  const latarCounts = useMemo(() => {
    const c = { semua: 0 };
    for (const l of LATARS) if (l.id !== "semua") c[l.id] = 0;
    for (const h of hits) {
      if (!passesLen(h.b)) continue;
      c.semua += 1;
      for (const id of h.b.era) if (c[id] !== void 0) c[id] += 1;
    }
    return c;
  }, [hits, preset]);
  const roleCounts = useMemo(() => {
    const c = {};
    const n = ROLES.length;
    const counts = ROLES.map(() => 0);
    for (const b of BOOKS) {
      if (!passesLen(b) || !passesLatar(b)) continue;
      const m = b.roleMask;
      if (!m) continue;
      for (let k = 0; k < n; k++) if (m & 1 << k) counts[k] += 1;
    }
    ROLES.forEach((r, k) => {
      c[r.id] = counts[k];
    });
    return c;
  }, [preset, latar]);
  const results = useMemo(() => {
    const out = hits.filter((h) => passesLen(h.b) && passesLatar(h.b));
    const byTitle = (x, y) => x.b.t.localeCompare(y.b.t, "id");
    const favFirst = (x, y) => preferFav ? (y.b.f ? 1 : 0) - (x.b.f ? 1 : 0) : 0;
    const popTie = (x, y) => (y.b.f ? 1 : 0) - (x.b.f ? 1 : 0) || (x.b.f && y.b.f ? x.b.f - y.b.f : 0) || y.b.l - x.b.l;
    if (sort === "tebal") out.sort((x, y) => favFirst(x, y) || y.b.len - x.b.len || y.score - x.score || popTie(x, y) || byTitle(x, y));
    else if (sort === "pendek") out.sort((x, y) => favFirst(x, y) || (x.b.len || 1e9) - (y.b.len || 1e9) || y.score - x.score || popTie(x, y) || byTitle(x, y));
    else if (query.phrase) out.sort((x, y) => favFirst(x, y) || y.score - x.score || popTie(x, y) || byTitle(x, y));
    else out.sort((x, y) => favFirst(x, y) || popTie(x, y) || y.b.len - x.b.len || byTitle(x, y));
    return out;
  }, [hits, preset, latar, sort, preferFav, query]);
  const visible = results.slice(0, limit);
  const favCount = useMemo(() => BOOKS.filter((b) => b.f).length, []);
  const activeRole = ROLES.find((r) => norm(r.query) === query.phrase) || null;
  function pickRole(r) {
    if (norm(input) === norm(r.query)) {
      setInput("");
      setQ("");
    } else {
      setInput(r.query);
      setQ(r.query);
    }
    setLimit(BATCH);
  }
  function toggleLatar(id) {
    if (id === "semua") setLatar([]);
    else setLatar((cur) => cur.indexOf(id) >= 0 ? cur.filter((x) => x !== id) : cur.concat([id]));
    setLimit(BATCH);
  }
  const active = input.trim() !== "" || latar.length > 0 || preset !== "all" || preferFav || sort !== "relevan" || !expand;
  function resetAll() {
    setInput("");
    setQ("");
    setExpand(true);
    setLatar([]);
    setPreset("all");
    setPreferFav(false);
    setSort("relevan");
    setLimit(BATCH);
    setOpenSyn({});
  }
  const criteria = [];
  if (query.phrase) criteria.push("kata \u201C" + q.trim() + "\u201D");
  if (latar.length) criteria.push(latar.map((id) => (LATARS.find((l) => l.id === id) || LATARS[0]).label).join(" / "));
  if (preset !== "all") criteria.push("Halaman " + (PRESETS.find((p) => p[0] === preset) || PRESETS[0])[1]);
  if (preferFav) criteria.push("Utamakan Favorit Baihe Link");
  const padanan = query.group ? query.terms.filter((t) => t !== query.phrase) : [];
  return jsxDEV("div", { className: dark ? "ps-root ps-dark" : "ps-root", children: [
    jsxDEV("style", { children: css }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 642,
      columnNumber: 7
    }, this),
    jsxDEV("div", { className: "ps-wrap", children: [
      jsxDEV("header", { className: "ps-hero", children: [
        jsxDEV("div", { className: "ps-kicker", children: "Koleksi Baihe \xB7 Alat Pencari" }, void 0, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 645,
          columnNumber: 11
        }, this),
        jsxDEV("h1", { className: "ps-title", children: "Pencari Profesi & Isi Sinopsis" }, void 0, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 646,
          columnNumber: 11
        }, this),
        jsxDEV("p", { className: "ps-sub", children: [
          "Ketik profesi, peran, atau premis tokoh utama \u2014 misalnya pengrajin giok, kaisar, guru, atau penangkap hantu \u2014 lalu seluruh ",
          fmt(SYN_TOTAL),
          " sinopsis bahasa Indonesia (plus judul, penulis, dan tag) langsung ditelusuri. Cuplikan sinopsis yang cocok ditampilkan dengan sorotan."
        ] }, void 0, true, {
          fileName: "source.canvas.tsx",
          lineNumber: 647,
          columnNumber: 11
        }, this),
        jsxDEV("div", { className: "ps-stats", children: [
          jsxDEV("div", { className: "ps-stat", children: [
            jsxDEV("b", { children: fmt(SYN_TOTAL) }, void 0, false, {
              fileName: "source.canvas.tsx",
              lineNumber: 649,
              columnNumber: 38
            }, this),
            jsxDEV("span", { children: "sinopsis bahasa Indonesia" }, void 0, false, {
              fileName: "source.canvas.tsx",
              lineNumber: 649,
              columnNumber: 61
            }, this)
          ] }, void 0, true, {
            fileName: "source.canvas.tsx",
            lineNumber: 649,
            columnNumber: 13
          }, this),
          jsxDEV("div", { className: "ps-stat", children: [
            jsxDEV("b", { children: fmt(BOOKS.length) }, void 0, false, {
              fileName: "source.canvas.tsx",
              lineNumber: 650,
              columnNumber: 38
            }, this),
            jsxDEV("span", { children: "novel ditelusuri" }, void 0, false, {
              fileName: "source.canvas.tsx",
              lineNumber: 650,
              columnNumber: 64
            }, this)
          ] }, void 0, true, {
            fileName: "source.canvas.tsx",
            lineNumber: 650,
            columnNumber: 13
          }, this),
          jsxDEV("div", { className: "ps-stat", children: [
            jsxDEV("b", { children: fmt(favCount) }, void 0, false, {
              fileName: "source.canvas.tsx",
              lineNumber: 651,
              columnNumber: 38
            }, this),
            jsxDEV("span", { children: "di Favorit Baihe Link" }, void 0, false, {
              fileName: "source.canvas.tsx",
              lineNumber: 651,
              columnNumber: 60
            }, this)
          ] }, void 0, true, {
            fileName: "source.canvas.tsx",
            lineNumber: 651,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "source.canvas.tsx",
          lineNumber: 648,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "source.canvas.tsx",
        lineNumber: 644,
        columnNumber: 9
      }, this),
      jsxDEV("a", { className: "ps-back", href: HOME, target: "_top", children: "\u2039 Kembali ke Beranda Koleksi Baihe" }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 654,
        columnNumber: 9
      }, this),
      jsxDEV("div", { className: "ps-panel", children: [
        jsxDEV("div", { className: "ps-block", children: [
          jsxDEV("div", { className: "ps-label", children: [
            "Cari profesi, peran, atau isi sinopsis",
            jsxDEV("button", { type: "button", className: "ps-reset", onClick: resetAll, children: "Reset" }, void 0, false, {
              fileName: "source.canvas.tsx",
              lineNumber: 659,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "source.canvas.tsx",
            lineNumber: 658,
            columnNumber: 13
          }, this),
          jsxDEV(SearchBox, { value: input, onChange: (v) => setInput(v) }, void 0, false, {
            fileName: "source.canvas.tsx",
            lineNumber: 661,
            columnNumber: 13
          }, this),
          jsxDEV("div", { className: "ps-synrow", children: jsxDEV("button", { type: "button", className: expand ? "ps-toggle on" : "ps-toggle", "aria-pressed": expand, onClick: () => {
            setExpand(!expand);
            setLimit(BATCH);
          }, children: [
            jsxDEV("span", { className: "sw", "aria-hidden": "true" }, void 0, false, {
              fileName: "source.canvas.tsx",
              lineNumber: 664,
              columnNumber: 17
            }, this),
            "Perluas padanan kata otomatis"
          ] }, void 0, true, {
            fileName: "source.canvas.tsx",
            lineNumber: 663,
            columnNumber: 15
          }, this) }, void 0, false, {
            fileName: "source.canvas.tsx",
            lineNumber: 662,
            columnNumber: 13
          }, this),
          query.phrase && expand && query.group ? jsxDEV("p", { className: "ps-padanan", children: [
            "Padanan yang ikut dicari untuk ",
            jsxDEV("b", { children: q.trim() }, void 0, false, {
              fileName: "source.canvas.tsx",
              lineNumber: 668,
              columnNumber: 72
            }, this),
            ": ",
            padanan.join(", "),
            "."
          ] }, void 0, true, {
            fileName: "source.canvas.tsx",
            lineNumber: 668,
            columnNumber: 15
          }, this) : query.phrase && !expand ? jsxDEV("p", { className: "ps-padanan", children: [
            "Mode frasa persis: hanya novel yang memuat kata \u201C",
            q.trim(),
            "\u201D apa adanya."
          ] }, void 0, true, {
            fileName: "source.canvas.tsx",
            lineNumber: 670,
            columnNumber: 15
          }, this) : jsxDEV("p", { className: "ps-padanan", children: "Tips: padanan kata otomatis ikut mencari istilah serupa, misalnya \u201Cguru\u201D juga menemukan dosen, pengajar, dan profesor. Matikan bila ingin mencari frasa persis." }, void 0, false, {
            fileName: "source.canvas.tsx",
            lineNumber: 672,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "source.canvas.tsx",
          lineNumber: 657,
          columnNumber: 11
        }, this),
        jsxDEV("div", { className: "ps-block", children: [
          jsxDEV("div", { className: "ps-label", children: [
            "Profesi & Peran Tokoh Utama ",
            jsxDEV("small", { children: "ketuk untuk mencari" }, void 0, false, {
              fileName: "source.canvas.tsx",
              lineNumber: 677,
              columnNumber: 71
            }, this)
          ] }, void 0, true, {
            fileName: "source.canvas.tsx",
            lineNumber: 677,
            columnNumber: 13
          }, this),
          jsxDEV("div", { className: "ps-pills", children: ROLES.map((r) => {
            const on = activeRole ? activeRole.id === r.id : false;
            return jsxDEV("button", { type: "button", className: on ? "ps-chip role on" : "ps-chip role", "aria-pressed": on, "data-role": r.id, onClick: () => pickRole(r), children: [
              jsxDEV("span", { className: "emo", "aria-hidden": "true", children: r.emo }, void 0, false, {
                fileName: "source.canvas.tsx",
                lineNumber: 683,
                columnNumber: 21
              }, this),
              r.label,
              jsxDEV("span", { className: "cnt", children: fmt(roleCounts[r.id] || 0) }, void 0, false, {
                fileName: "source.canvas.tsx",
                lineNumber: 683,
                columnNumber: 85
              }, this)
            ] }, r.id, true, {
              fileName: "source.canvas.tsx",
              lineNumber: 682,
              columnNumber: 19
            }, this);
          }) }, void 0, false, {
            fileName: "source.canvas.tsx",
            lineNumber: 678,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "source.canvas.tsx",
          lineNumber: 676,
          columnNumber: 11
        }, this),
        jsxDEV("div", { className: "ps-block", children: [
          jsxDEV("div", { className: "ps-label", children: [
            "Latar / Era ",
            jsxDEV("small", { children: "boleh pilih lebih dari satu" }, void 0, false, {
              fileName: "source.canvas.tsx",
              lineNumber: 691,
              columnNumber: 51
            }, this)
          ] }, void 0, true, {
            fileName: "source.canvas.tsx",
            lineNumber: 691,
            columnNumber: 13
          }, this),
          jsxDEV("div", { className: "ps-pills", children: LATARS.map((l) => {
            const on = l.id === "semua" ? latar.length === 0 : latar.indexOf(l.id) >= 0;
            return jsxDEV("button", { type: "button", className: on ? "ps-chip latar on" : "ps-chip latar", "aria-pressed": on, "data-latar": l.id, onClick: () => toggleLatar(l.id), children: [
              jsxDEV("span", { className: "emo", "aria-hidden": "true", children: l.emo }, void 0, false, {
                fileName: "source.canvas.tsx",
                lineNumber: 697,
                columnNumber: 21
              }, this),
              l.label,
              jsxDEV("span", { className: "cnt", children: fmt(latarCounts[l.id] || 0) }, void 0, false, {
                fileName: "source.canvas.tsx",
                lineNumber: 697,
                columnNumber: 85
              }, this)
            ] }, l.id, true, {
              fileName: "source.canvas.tsx",
              lineNumber: 696,
              columnNumber: 19
            }, this);
          }) }, void 0, false, {
            fileName: "source.canvas.tsx",
            lineNumber: 692,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "source.canvas.tsx",
          lineNumber: 690,
          columnNumber: 11
        }, this),
        jsxDEV("div", { className: "ps-block", children: [
          jsxDEV("div", { className: "ps-label", children: "Panjang Halaman" }, void 0, false, {
            fileName: "source.canvas.tsx",
            lineNumber: 705,
            columnNumber: 13
          }, this),
          jsxDEV("div", { className: "ps-pills", children: PRESETS.map(([k, label]) => jsxDEV("button", { type: "button", className: preset === k ? "ps-chip page on" : "ps-chip page", onClick: () => {
            setPreset(k);
            setLimit(BATCH);
          }, children: label }, k, false, {
            fileName: "source.canvas.tsx",
            lineNumber: 708,
            columnNumber: 17
          }, this)) }, void 0, false, {
            fileName: "source.canvas.tsx",
            lineNumber: 706,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "source.canvas.tsx",
          lineNumber: 704,
          columnNumber: 11
        }, this),
        jsxDEV("div", { className: "ps-block", children: [
          jsxDEV("div", { className: "ps-label", children: "Urutkan" }, void 0, false, {
            fileName: "source.canvas.tsx",
            lineNumber: 714,
            columnNumber: 13
          }, this),
          jsxDEV("div", { className: "ps-pills", children: SORTS.map(([k, label]) => jsxDEV("button", { type: "button", className: sort === k ? "ps-chip sort on" : "ps-chip sort", onClick: () => {
            setSort(k);
            setLimit(BATCH);
          }, children: label }, k, false, {
            fileName: "source.canvas.tsx",
            lineNumber: 717,
            columnNumber: 17
          }, this)) }, void 0, false, {
            fileName: "source.canvas.tsx",
            lineNumber: 715,
            columnNumber: 13
          }, this),
          jsxDEV("div", { className: "ps-synrow", children: [
            jsxDEV("button", { type: "button", className: preferFav ? "ps-toggle fav on" : "ps-toggle fav", "aria-pressed": preferFav, onClick: () => {
              setPreferFav(!preferFav);
              setLimit(BATCH);
            }, children: [
              jsxDEV("span", { className: "sw", "aria-hidden": "true" }, void 0, false, {
                fileName: "source.canvas.tsx",
                lineNumber: 722,
                columnNumber: 17
              }, this),
              "Utamakan Favorit Baihe Link"
            ] }, void 0, true, {
              fileName: "source.canvas.tsx",
              lineNumber: 721,
              columnNumber: 15
            }, this),
            active ? jsxDEV("button", { type: "button", className: "ps-reset", onClick: resetAll, children: "Reset semua" }, void 0, false, {
              fileName: "source.canvas.tsx",
              lineNumber: 724,
              columnNumber: 25
            }, this) : null
          ] }, void 0, true, {
            fileName: "source.canvas.tsx",
            lineNumber: 720,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "source.canvas.tsx",
          lineNumber: 713,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "source.canvas.tsx",
        lineNumber: 656,
        columnNumber: 9
      }, this),
      jsxDEV("div", { className: "ps-summary", "aria-live": "polite", children: [
        query.phrase ? jsxDEV(Fragment, { children: [
          "Ditemukan ",
          jsxDEV("b", { children: [
            fmt(results.length),
            " novel"
          ] }, void 0, true, {
            fileName: "source.canvas.tsx",
            lineNumber: 730,
            columnNumber: 39
          }, this),
          " ",
          jsxDEV("span", { className: "crit", children: [
            "sesuai pencarian (",
            criteria.join(", "),
            ")"
          ] }, void 0, true, {
            fileName: "source.canvas.tsx",
            lineNumber: 730,
            columnNumber: 74
          }, this)
        ] }, void 0, true, {
          fileName: "source.canvas.tsx",
          lineNumber: 730,
          columnNumber: 27
        }, this) : jsxDEV(Fragment, { children: [
          jsxDEV("b", { children: [
            fmt(results.length),
            " novel"
          ] }, void 0, true, {
            fileName: "source.canvas.tsx",
            lineNumber: 730,
            columnNumber: 152
          }, this),
          " ",
          jsxDEV("span", { className: "crit", children: [
            criteria.length ? "sesuai filter (" + criteria.join(", ") + ")" : "di seluruh koleksi",
            " \xB7 ketik profesi atau peran untuk mulai mencari"
          ] }, void 0, true, {
            fileName: "source.canvas.tsx",
            lineNumber: 730,
            columnNumber: 187
          }, this)
        ] }, void 0, true, {
          fileName: "source.canvas.tsx",
          lineNumber: 730,
          columnNumber: 150
        }, this),
        results.length > visible.length ? jsxDEV("span", { className: "crit", children: [
          " \xB7 menampilkan ",
          fmt(visible.length)
        ] }, void 0, true, {
          fileName: "source.canvas.tsx",
          lineNumber: 731,
          columnNumber: 46
        }, this) : null
      ] }, void 0, true, {
        fileName: "source.canvas.tsx",
        lineNumber: 729,
        columnNumber: 9
      }, this),
      results.length ? jsxDEV("div", { className: "ps-grid", children: visible.map((h) => jsxDEV(NovelCard, { h, q: query, open: !!openSyn[h.b.i], toggle: () => setOpenSyn(Object.assign({}, openSyn, { [h.b.i]: !openSyn[h.b.i] })) }, h.b.i, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 737,
        columnNumber: 15
      }, this)) }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 735,
        columnNumber: 11
      }, this) : jsxDEV("div", { className: "ps-empty", children: "Tidak ada novel yang cocok dengan pencarian ini. Coba kata lain, aktifkan \u201CPerluas padanan kata otomatis\u201D, kurangi filter, atau tekan \u201CReset\u201D." }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 741,
        columnNumber: 11
      }, this),
      results.length > visible.length ? jsxDEV("div", { className: "ps-more", children: jsxDEV("button", { type: "button", className: "ps-morebtn", onClick: () => setLimit(limit + BATCH), children: [
        "Muat ",
        Math.min(BATCH, results.length - visible.length),
        " novel lagi (tersisa ",
        fmt(results.length - visible.length),
        " novel)"
      ] }, void 0, true, {
        fileName: "source.canvas.tsx",
        lineNumber: 744,
        columnNumber: 36
      }, this) }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 744,
        columnNumber: 11
      }, this) : null,
      jsxDEV("div", { className: "ps-foot", children: "Koleksi Baihe \xB7 Pencari Profesi & Isi Sinopsis" }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 746,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "source.canvas.tsx",
      lineNumber: 643,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "source.canvas.tsx",
    lineNumber: 641,
    columnNumber: 5
  }, this);
}
function NovelCard(props) {
  const { h, q } = props;
  const b = h.b;
  const color = coverColor(b.t);
  const syn = b.syn;
  const terms = h.terms;
  const snip = q.phrase ? snippetOf(b, terms) : null;
  const pageLabel = b.p ? fmt(b.p) + " halaman" : b.c ? fmt(b.c) + " bab" : "Halaman ?";
  const shelves = b.sh.slice().sort((x, y) => (SHELVES[x[0]] && SHELVES[x[0]][2] === "fav" ? 0 : 1) - (SHELVES[y[0]] && SHELVES[y[0]][2] === "fav" ? 0 : 1));
  const eraLabels = b.era.map((id) => (LATARS.find((l) => l.id === id) || LATARS[0]).label);
  const whereLabel = h.where === "judul" ? "Cocok di judul" : h.where === "tag" ? "Cocok di tag / penulis" : h.where === "sinopsis" ? "Cocok di sinopsis" : "";
  const extraTerms = terms.filter((t) => t !== q.phrase);
  return jsxDEV("article", { className: "ps-card", style: { ["--acc"]: color }, children: [
    jsxDEV("div", { className: "ps-top", children: [
      jsxDEV("span", { className: "ps-book", style: { background: color }, "aria-hidden": "true", children: initial(b.t) }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 767,
        columnNumber: 9
      }, this),
      jsxDEV("div", { className: "ps-h", children: [
        jsxDEV("h3", { className: "ps-t", children: q.phrase ? highlight(b.t, terms) : b.t }, void 0, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 769,
          columnNumber: 11
        }, this),
        b.o ? jsxDEV("div", { className: "ps-o", children: b.o }, void 0, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 770,
          columnNumber: 18
        }, this) : null
      ] }, void 0, true, {
        fileName: "source.canvas.tsx",
        lineNumber: 768,
        columnNumber: 9
      }, this),
      jsxDEV("span", { className: b.p || b.c ? "ps-pages" : "ps-pages none", children: pageLabel }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 772,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "source.canvas.tsx",
      lineNumber: 766,
      columnNumber: 7
    }, this),
    b.a ? jsxDEV("div", { className: "ps-a", children: [
      "Penulis: ",
      jsxDEV("b", { children: q.phrase ? highlight(b.a, terms) : b.a }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 774,
        columnNumber: 45
      }, this)
    ] }, void 0, true, {
      fileName: "source.canvas.tsx",
      lineNumber: 774,
      columnNumber: 14
    }, this) : null,
    jsxDEV("div", { className: "ps-badges", children: [
      b.u ? jsxDEV("span", { className: "ps-b ps-b-done", children: STATUSES[b.st] || "Tamat" }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 776,
        columnNumber: 16
      }, this) : null,
      b.g ? jsxDEV("span", { className: "ps-b ps-b-genre", children: b.g }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 777,
        columnNumber: 16
      }, this) : null,
      eraLabels.map((e) => jsxDEV("span", { className: "ps-b ps-b-era", children: e }, e, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 778,
        columnNumber: 31
      }, this)),
      b.f ? jsxDEV("span", { className: "ps-b ps-b-fav", children: [
        "Favorit #",
        fmt(b.f)
      ] }, void 0, true, {
        fileName: "source.canvas.tsx",
        lineNumber: 779,
        columnNumber: 16
      }, this) : null,
      b.l ? jsxDEV("span", { className: "ps-b ps-b-like", children: [
        fmt(b.l),
        " suka"
      ] }, void 0, true, {
        fileName: "source.canvas.tsx",
        lineNumber: 780,
        columnNumber: 16
      }, this) : null,
      q.phrase && whereLabel ? jsxDEV("span", { className: "ps-b ps-b-hit", children: [
        whereLabel,
        extraTerms.length && h.where !== "judul" ? "" : ""
      ] }, void 0, true, {
        fileName: "source.canvas.tsx",
        lineNumber: 781,
        columnNumber: 35
      }, this) : null
    ] }, void 0, true, {
      fileName: "source.canvas.tsx",
      lineNumber: 775,
      columnNumber: 7
    }, this),
    shelves.length ? jsxDEV("div", { className: "ps-shelves", children: shelves.map((s) => jsxDEV("a", { className: "ps-shelf", href: STORE + (SHELVES[s[0]] ? SHELVES[s[0]][0] : ""), target: "_top", children: [
      SHELVES[s[0]] ? SHELVES[s[0]][1] : "Rak",
      s[1] ? " \xB7 " + s[1] : "",
      "\xA0\u2192"
    ] }, s[0], true, {
      fileName: "source.canvas.tsx",
      lineNumber: 786,
      columnNumber: 13
    }, this)) }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 784,
      columnNumber: 9
    }, this) : null,
    syn ? jsxDEV("div", { children: [
      (snip || !q.phrase) && !props.open ? jsxDEV("div", { children: [
        jsxDEV("div", { className: "ps-synlbl", children: q.phrase && firstHitInOriginal(b, terms) >= 0 ? "Cuplikan sinopsis yang cocok" : "Awal sinopsis" }, void 0, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 794,
          columnNumber: 15
        }, this),
        jsxDEV("p", { className: "ps-snip", children: (() => {
          const s = snip || snippetOf(b, []);
          if (!s) return null;
          return jsxDEV(Fragment, { children: [
            s.lead ? "\u2026 " : "",
            q.phrase ? highlight(s.text, terms) : s.text,
            s.tail ? " \u2026" : ""
          ] }, void 0, true, {
            fileName: "source.canvas.tsx",
            lineNumber: 795,
            columnNumber: 112
          }, this);
        })() }, void 0, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 795,
          columnNumber: 15
        }, this)
      ] }, void 0, true, {
        fileName: "source.canvas.tsx",
        lineNumber: 793,
        columnNumber: 13
      }, this) : jsxDEV("div", { children: [
        jsxDEV("div", { className: "ps-synlbl", children: "Sinopsis lengkap" }, void 0, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 799,
          columnNumber: 15
        }, this),
        jsxDEV("p", { className: "ps-syn", children: q.phrase ? highlight(syn, terms) : syn }, void 0, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 800,
          columnNumber: 15
        }, this)
      ] }, void 0, true, {
        fileName: "source.canvas.tsx",
        lineNumber: 798,
        columnNumber: 13
      }, this),
      snip || !q.phrase ? jsxDEV("button", { type: "button", className: "ps-more-syn", onClick: props.toggle, children: props.open ? "Ringkas sinopsis" : "Baca sinopsis lengkap" }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 804,
        columnNumber: 13
      }, this) : null,
      !q.phrase && !props.open ? null : null
    ] }, void 0, true, {
      fileName: "source.canvas.tsx",
      lineNumber: 791,
      columnNumber: 9
    }, this) : jsxDEV("p", { className: "ps-note", style: { margin: 0 }, children: "Sinopsis belum tersedia." }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 809,
      columnNumber: 9
    }, this),
    b.u ? jsxDEV("div", { className: "ps-cardactions", children: jsxDEV("a", { className: "ps-btn", href: b.u, target: "_blank", rel: "noopener noreferrer", children: hostLabel(b.u) }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 813,
      columnNumber: 11
    }, this) }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 812,
      columnNumber: 9
    }, this) : null
  ] }, void 0, true, {
    fileName: "source.canvas.tsx",
    lineNumber: 765,
    columnNumber: 5
  }, this);
}
function App() {
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let alive = true;
    Promise.all([loadFilterIndex(), loadFullSynopses()]).then((pair) => {
      if (!pair[0]) throw new Error("indeks");
      prepare(pair[0], pair[1] || { byId: {} });
      if (alive) setReady(true);
    }).catch(() => {
      if (alive) setFailed(true);
    });
    return () => {
      alive = false;
    };
  }, []);
  const { dark, css } = useThemeCss();
  if (!ready) {
    return jsxDEV("div", { className: dark ? "ps-root ps-dark" : "ps-root", children: [
      jsxDEV("style", { children: css }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 836,
        columnNumber: 9
      }, this),
      jsxDEV("div", { className: "ps-wrap", children: [
        jsxDEV("a", { className: "ps-back", href: HOME, target: "_top", children: "\u2039 Kembali ke Beranda Koleksi Baihe" }, void 0, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 838,
          columnNumber: 11
        }, this),
        jsxDEV("div", { className: "ps-empty", children: failed ? "Data koleksi gagal dimuat. Coba muat ulang halaman." : "Memuat 10.156 sinopsis\u2026" }, void 0, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 839,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "source.canvas.tsx",
        lineNumber: 837,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "source.canvas.tsx",
      lineNumber: 835,
      columnNumber: 7
    }, this);
  }
  return jsxDEV(LoadedApp, {}, void 0, false, {
    fileName: "source.canvas.tsx",
    lineNumber: 844,
    columnNumber: 10
  }, this);
}
export {
  App as default
};
