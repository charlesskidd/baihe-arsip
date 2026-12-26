globalThis.__cursorCanvasSourceAnchors={"sourceFile":"source.canvas.tsx"};


const HOME = "../index.html";
const STORE = "";
const BATCH = 20;
const COVERS = ["#c2557f", "#7c6bd6", "#0f8a7a", "#d4762a", "#4f6fd8", "#b0446f", "#2f8f5b", "#a8558f"];
const FEATURED = ["Romantis Manis", "Dunia Hiburan", "ABO", "Kiamat", "Balas Dendam", "Cepat Lewat", "Transmigrasi", "Masuk ke Novel", "Sistem", "Terlahir Kembali", "Sekolah / Kampus", "CEO / Dunia Kerja", "Pernikahan Kontrak", "Misteri / Detektif", "Menyamar Jadi Laki-Laki", "Aliran Tak Terbatas", "Fantasi", "Horor & Supranatural", "Musuh Jadi Cinta", "Teman Masa Kecil", "Kehidupan Sehari-hari", "Lintas Waktu"];
const TAG_LABEL = { "Sekolah / Kampus": "Kampus / Sekolah", "CEO / Dunia Kerja": "Kantor / CEO" };
const TAG_EMO = {
  "Romantis Manis": "\u{1F338}",
  "Dunia Hiburan": "\u{1F3AC}",
  "ABO": "\u2728",
  "Kiamat": "\u26A1",
  "Balas Dendam": "\u{1F525}",
  "Cepat Lewat": "\u{1F300}",
  "Transmigrasi": "\u{1F4DA}",
  "Masuk ke Novel": "\u{1F4D6}",
  "Sistem": "\u{1F9E9}",
  "Terlahir Kembali": "\u{1F501}",
  "Sekolah / Kampus": "\u{1F392}",
  "CEO / Dunia Kerja": "\u{1F4BC}",
  "Pernikahan Kontrak": "\u{1F48D}",
  "Misteri / Detektif": "\u{1F50E}",
  "Menyamar Jadi Laki-Laki": "\u{1F3AD}",
  "Aliran Tak Terbatas": "\u267E\uFE0F",
  "Fantasi": "\u{1F9DA}",
  "Horor & Supranatural": "\u{1F47B}",
  "Musuh Jadi Cinta": "\u{1F4A2}",
  "Teman Masa Kecil": "\u{1F9F8}",
  "Kehidupan Sehari-hari": "\u{1F375}",
  "Lintas Waktu": "\u23F3"
};
const ERA_HIDE = ["Modern", "Modern Dunia Alternatif", "Kuno / Kerajaan", "Novel Kuno", "Kuno Dunia Alternatif", "Kultivasi / Xianxia", "Sci-Fi / Antarbintang", "Era Republik Tiongkok", "Era republik", "Era 80-an", "Era 70-an"];
function tagLabel(name) {
  return TAG_LABEL[name] || name;
}
function tagEmo(name) {
  return TAG_EMO[name] || "\u{1F3F7}\uFE0F";
}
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
const PREVIEW_JSON = '{"v":1,"preview":true,"tags":["Modern","Romantis Manis","Masuk ke Novel","Kuno / Kerajaan","Transmigrasi","Kehidupan Sehari-hari","ABO","Sistem","CEO / Dunia Kerja","Cepat Lewat","Kiamat","Pernikahan Kontrak","Kiamat & Sci-Fi","Ringan","Santai tanpa ambisi","Cahaya Bulan Putih"],"tagCounts":[5109,3172,1335,1179,1143,829,758,640,610,599,224,200,106,54,19,6],"authors":["Lu\xF2 Xi\u01CEo P\xE0i (\u6D1B\u5C0F\u6E43)","Xi\u01D4 M\xF9 X\u012B (\u673D\u6728\u516E)","L\xEDng Zh\u014Du (\u94C3\u821F)","Xi\xE1n F\xFA Y\xFA Sh\u0113ng (\u95F2\u6D6E\u4F59\u751F)","Xi\xE0o L\xE1n (\u7B11\u84DD)","M\u01CEng B\xE1i (\u83BD\u767D)"],"genres":["Kiamat","ABO","CEO & Dunia Kerja","Romansa Modern","Masuk ke Novel","Quick Wear"],"statuses":["Tamat","Berlanjut","Dihentikan"],"shelves":[["f1a6df5f-447f-4cef-89c6-dc5bd4c183e6","Rak 3 \xB7 Baihe ABO & Interstellar / Sci-Fi","rak"],["759c31ee-ada0-40ff-a0a8-b49654773c25","Rak 10 \xB7 Baihe Transmigrasi, Quick Wear & Sistem","rak"],["6535072f-a839-480a-9eb2-1a81f475f3e1","Rak 12 \xB7 Baihe Dunia Kiamat & Survival","rak"],["b43ecd4a-a6df-4bd7-b7e6-acf4e2d645dd","Rak 25 \xB7 Baihe Romansa Modern & Kehidupan Sehari-hari (Part 2)","rak"],["f37608fe-31b5-4bb6-87cc-e753349b8cc7","Rak 31 \xB7 Baihe CEO, Dunia Kerja & Pernikahan Kontrak (Part 3)","rak"],["1bb33a9e-8de1-4296-879d-007fa4b62019","Rak 38 \xB7 Baihe Transmigrasi, Quick Wear & Sistem (Part 3)","rak"],["e6add9d7-9a91-4859-bd17-c4d7f5d2f798","Rak Favorit 01","fav"],["5cda8125-c301-4b4a-a182-087f080b750f","Rak Favorit 02","fav"],["6c82593f-e511-4e58-80a1-8df0de8ab36c","Rak Favorit 03","fav"]],"books":[["Setelah Bertransmigrasi Menjadi Tokoh Utama, Aku Diculik oleh Omega Penjahat","\u7A7F\u6210\u4E3B\u89D2\u7684\u6211\u88AB\u53CD\u6D3EOmega\u62D0\u8DD1\u4E86 \xB7 Chu\u0101n Ch\xE9ng Zh\u01D4 Ji\u01CEo De W\u01D2 B\xE8i F\u01CEn P\xE0i Omega Gu\u01CEi P\u01CEo Le",1,4,233,5943,275,0,[1,2,4,6,9,10],[[6,"Favorit #275"],[5,""]],"https://www.52shuku.net/gl/b/bjNor.html","r41-084",0,{"alt":["Sebagai protagonis, saya diculik oleh penjahat Omega"]}],["Aku Mengendarai Mobil Rumah di Akhir Dunia","\u6211\u5728\u672B\u65E5\u5F00\u623F\u8F66gl \xB7 W\u01D2 Z\xE0i M\xF2 R\xEC K\u0101i F\xE1ng Ch\u0113 gl",3,0,375,4388,312,0,[6,7,10,12],[[6,"Favorit #312"],[2,""]],"https://www.52shuku.net/gl/b/bjLZe.html","r15-25",0,{"alt":["Saya pernah mengendarai RV GL di masa kiamat"]}],["Istriku adalah Tokoh Utama Tangguh dari Novel Alpha Brengsek","\u8001\u5A46\u662F\u6E23A\u6587\u5927\u4F6C\u5973\u4E3B \xB7 L\u01CEo P\xF3 Sh\xEC Zh\u0101 A W\xE9n D\xE0 L\u01CEo N\u01DA Zh\u01D4",4,3,239,26531,535,0,[0,1,3,5,6,10,13,14],[[7,"Favorit #535"],[3,""]],"https://www.52shuku.net/gl/10_b/bjYVy.html","r28-001",0,{"alt":["Istrinya adalah tokoh utama dalam novel yang menjijikkan"]}],["Menjadi Atasan Umpan dari Tokoh Utama yang Difabel","\u7A7F\u6210\u6B8B\u75BE\u5973\u4E3B\u7684\u70AE\u7070\u4E0A\u53F8 \xB7 Chu\u0101n Ch\xE9ng C\xE1n J\xED N\u01DA Zh\u01D4 De P\xE0o Hu\u012B Sh\xE0ng S\u012B",2,2,238,9798,596,0,[1,2,6,8,10,11,14],[[7,"Favorit #596"],[4,""]],"https://www.52shuku.net/gl/b/bjQ9S.html","r34-049",0,{"alt":["Dia bertransmigrasi menjadi bos tokoh figuran dari tokoh utama wanita yang cacat"]}],["Bertransmigrasi Menjadi Alpha Brengsek di Novel Tanah Tandus","\u7A7F\u6210\u5E9F\u571F\u6587\u91CC\u7684\u6E23A \xB7 Chu\u0101n Ch\xE9ng F\xE8i T\u01D4 W\xE9n L\u01D0 De Zh\u0101 A",0,1,415,113738,1173,0,[1,2,6,10],[[8,"Favorit #1173"],[0,""]],"https://www.52shuku.net/gl/b/bjNEf.html","r6-25-transmigrated-into-the-scumbag-alpha-of-a-wastel",0,{"alt":["Transmigrated into the Scumbag Alpha of a Wasteland Novel","Bermigrasi menjadi sampah A dari novel wasteland"]}],["Cahaya Bulan Putih yang Terlahir Pemberontak (Quick Wear)","\u5FEB\u7A7F\u4E4B\u767D\u6708\u5149\u5979\u5929\u751F\u53CD\u9AA8 \xB7 Ku\xE0i Chu\u0101n Zh\u012B B\xE1i Yu\xE8 Gu\u0101ng T\u0101 Ti\u0101n Sh\u0113ng F\u01CEn G\u01D4",5,5,362,0,0,0,[6,7,9,10,15],[[1,""]],"https://www.52shuku.net/gl/b/bjNGT.html","r13-08",0,{}]],"total":10147,"totalTags":931,"syn":{"r41-084":"Seorang pengecut yang bertransmigrasi menjadi protagonis novel apokaliptik adalah satu hal, tapi penjahatnya juga sangat kuat! Apa yang harus Anda lakukan saat ","r15-25":"Hidup dalam keputusasaan (memotong dengan pisau di tempat), dan penganiayaan parah dengan alpha top delusional\xD7 menimbulkan masalah bagi ibunya, omega bottom pa","r28-001":"[Ikan asin yang fokus pada satu hal elit manis dengan seni bela diri eksplosif top anjing besar X jenius bisnis tsundere tipe kakak perempuan tipe kucing bawah,","r34-049":"Dalam kiamat, Pei Yujiang adalah perwujudan sikap dingin dan asketis\u2014berwajah besi, netral dan terkenal sulit dihadapi. Setelah tewas dalam pertempuran berdarah","r6-25-transmigrated-into-the-scumbag-alpha-of-a-wastel":"Chen Wan membuka matanya dan mendapati dirinya bertransmigrasi ke dalam novel pasca-apokaliptik yang melodramatis, menjadi A yang menyerahkan istrinya kepada or","r13-08":"Mengira dia tidak punya perasaan, dia akhirnya menjinakkan mangsanya dan secara tidak sengaja membengkokkan dirinya, uke tipe memancing melawan seme yang eksent"}}';
const CSS = `
.fb-root{--bg:#ffffff;--ink:#1f2933;--card:#ffffff;--hero2:#ffffff;--heroB:#f3d6e2;--title:#5a2340;--sub:#4b5a63;--statB:#f0dde6;--accent:#b0446f;--muted:#5b6b73;--sbB:#f0cddd;--sbBg:#fffafb;--clearBg:#fbeaf1;--toolB:#ecd9e2;--secB:#eee1e7;--chipBg:#ffffff;--chipInk:#5b4a53;--soft:#fdf6f9;--line:#f1e4ea;--foot:#8a979c;--teal:#0f7f78;--tealBg:#e6f6f3;--rose:#b0446f;--roseBg:#fbeaf1;--shadow:rgba(90,35,64,0.06);background:var(--bg);color:var(--ink);min-height:100vh;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Noto Sans",sans-serif;-webkit-text-size-adjust:100%;overflow-x:hidden}
.fb-root.fb-dark{--bg:BG;--ink:INK;--card:CARD;--hero2:BG;--heroB:color-mix(in srgb,#c2557f 38%,BG);--title:color-mix(in srgb,#f6c6d8 80%,INK);--sub:SUB;--statB:BORDER;--accent:#f09bbb;--muted:SUB;--sbB:color-mix(in srgb,#c2557f 42%,BG);--sbBg:SUBTLE;--clearBg:color-mix(in srgb,#c2557f 20%,BG);--toolB:BORDER;--secB:BORDER;--chipBg:SUBTLE;--chipInk:SUB;--soft:SUBTLE;--line:BORDER;--foot:SUB;--teal:#4fd1c5;--tealBg:color-mix(in srgb,#0f9d94 20%,BG);--rose:#f09bbb;--roseBg:color-mix(in srgb,#c2557f 20%,BG);--shadow:rgba(0,0,0,0.3)}
.fb-root *{box-sizing:border-box}
.fb-wrap{max-width:860px;margin:0 auto;padding:16px 14px 48px}
.fb-hero{border-radius:20px;padding:22px 20px 20px;background:linear-gradient(135deg,#fdeef4 0%,var(--hero2) 55%,#e6faf7 100%);border:1px solid var(--heroB);box-shadow:0 6px 20px rgba(194,85,127,0.08)}
.fb-dark .fb-hero{background:linear-gradient(135deg,color-mix(in srgb,#c2557f 20%,BG) 0%,BG 55%,color-mix(in srgb,#0f9d94 14%,BG) 100%)}
.fb-kicker{font-size:12px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:#c2557f}
.fb-dark .fb-kicker{color:#f09bbb}
.fb-title{margin:4px 0 6px;font-size:27px;line-height:1.18;font-weight:900;color:var(--title)}
.fb-sub{margin:0;font-size:14.5px;line-height:1.55;color:var(--sub)}
.fb-stats{display:flex;gap:8px;margin-top:14px;flex-wrap:wrap}
.fb-stat{flex:1 1 90px;background:var(--card);border:1px solid var(--statB);border-radius:14px;padding:10px 12px}
.fb-stat b{display:block;font-size:21px;font-weight:900;color:var(--accent)}
.fb-stat span{font-size:12.5px;color:var(--muted)}
.fb-back{display:inline-flex;align-items:center;gap:6px;margin:12px 2px 0;font-size:13.5px;font-weight:700;color:var(--accent);text-decoration:none}
.fb-panel{margin-top:14px;border:1px solid var(--secB);border-radius:18px;background:var(--card);padding:14px 12px 6px;box-shadow:0 2px 10px var(--shadow)}
.fb-block{padding:0 0 12px;margin:0 0 12px;border-bottom:1px dashed var(--line)}
.fb-block:last-child{border-bottom:0;margin-bottom:4px}
.fb-label{display:flex;align-items:baseline;justify-content:space-between;gap:8px;flex-wrap:wrap;margin:0 2px 8px;font-size:13px;font-weight:800;color:var(--title);letter-spacing:.01em}
.fb-label small{font-weight:600;color:var(--muted);font-size:12px}
.fb-searchbox{display:flex;align-items:center;gap:8px;flex-wrap:nowrap;border:2px solid var(--sbB);border-radius:16px;padding:0 6px 0 14px;background:var(--sbBg);box-shadow:0 3px 12px rgba(194,85,127,0.07)}
.fb-searchbox:focus-within{border-color:#c2557f}
.fb-searchbox.sm{border-width:1.5px;border-radius:12px;padding-left:12px}
.fb-ico{font-size:18px;line-height:1;color:#c2557f;flex:none}
.fb-input{flex:1 1 auto;border:0;outline:0;background:transparent;font-size:16px;padding:12px 0;color:var(--ink);min-width:0;font-family:inherit}
.fb-searchbox.sm .fb-input{font-size:15px;padding:9px 0}
.fb-input::-webkit-search-cancel-button{display:none}
.fb-clear{flex:none;width:34px;height:34px;border:0;border-radius:50%;background:var(--clearBg);color:var(--accent);font-size:20px;line-height:1;font-weight:700;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;padding:0;font-family:inherit}
.fb-searchbox.sm .fb-clear{width:28px;height:28px;font-size:17px}
.fb-pills{display:flex;flex-wrap:wrap;gap:6px}
.fb-chip{display:inline-flex;align-items:center;gap:6px;white-space:nowrap}
.fb-chip .emo{font-size:15px;line-height:1}
.fb-chip .cnt{font-size:11.5px;font-weight:800;border-radius:999px;padding:1px 7px;background:var(--roseBg);color:var(--accent)}
.fb-chip.on .cnt{background:rgba(255,255,255,.22);color:#fff}
.fb-chip.latar,.fb-chip.tag,.fb-chip.page{background:#ffffff;border-color:var(--toolB);color:var(--chipInk)}
.fb-chip.latar .cnt{background:#eef1fb;color:#3d4a8a}
.fb-chip.tag .cnt{background:#fbeaf1;color:#b0446f}
.fb-chip.page .cnt{background:#fff6ea;color:#9a6230}
.fb-chip.latar.on{background:#4656a3;border-color:#4656a3;color:#fff}
.fb-chip.tag.on{background:#b0446f;border-color:#b0446f;color:#fff}
.fb-chip.page.on{background:#b8752e;border-color:#b8752e;color:#fff}
.fb-chip.latar.on .cnt,.fb-chip.tag.on .cnt,.fb-chip.page.on .cnt{background:rgba(255,255,255,.22);color:#fff}
.fb-dark .fb-chip.latar,.fb-dark .fb-chip.tag,.fb-dark .fb-chip.page{background:var(--chipBg);color:var(--chipInk)}
.fb-dark .fb-chip.latar.on{background:#5c6bc0;border-color:#5c6bc0;color:#fff}
.fb-dark .fb-chip.page.on{background:#c4843a;border-color:#c4843a;color:#fff}
.fb-label .fb-reset{margin-left:auto}

.fb-chip{border:1px solid var(--toolB);background:var(--chipBg);color:var(--chipInk);font:inherit;font-size:13px;font-weight:700;border-radius:999px;padding:7px 12px;cursor:pointer;line-height:1.3;min-height:36px;max-width:100%}
.fb-chip.on{background:#b0446f;border-color:#b0446f;color:#ffffff}
.fb-dark .fb-chip.on{background:#c2557f;border-color:#c2557f}
.fb-chip .n{font-weight:600;opacity:.75;margin-left:4px;font-size:11.5px}
.fb-chip.tag{font-size:12.5px;padding:6px 11px}
.fb-chip.ghost{border-style:dashed;color:var(--accent)}
.fb-range{display:flex;align-items:center;gap:8px;margin-top:10px;flex-wrap:wrap}
.fb-range label{display:flex;align-items:center;gap:6px;font-size:13px;font-weight:700;color:var(--sub);flex:1 1 130px;min-width:0}
.fb-num{flex:1 1 auto;min-width:0;width:100%;border:1.5px solid var(--sbB);border-radius:12px;background:var(--sbBg);color:var(--ink);font:inherit;font-size:16px;padding:8px 10px;outline:0}
.fb-num:focus{border-color:#c2557f}
.fb-range .dash{color:var(--muted);font-weight:800}
.fb-selected{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 8px}
.fb-sel{display:inline-flex;align-items:center;gap:6px;border:0;background:#b0446f;color:#ffffff;font:inherit;font-size:12.5px;font-weight:800;border-radius:999px;padding:6px 8px 6px 12px;cursor:pointer;line-height:1.3}
.fb-dark .fb-sel{background:#c2557f}
.fb-sel span{display:inline-flex;width:18px;height:18px;border-radius:50%;background:rgba(255,255,255,0.25);align-items:center;justify-content:center;font-size:13px}
.fb-mode{display:flex;gap:6px;margin-top:10px;flex-wrap:wrap}
.fb-seg{display:inline-flex;border:1px solid var(--toolB);border-radius:999px;padding:3px;background:var(--soft);max-width:100%}
.fb-seg button{border:0;background:transparent;color:var(--chipInk);font:inherit;font-size:12.5px;font-weight:800;border-radius:999px;padding:7px 11px;cursor:pointer;line-height:1.3}
.fb-seg button.on{background:#b0446f;color:#ffffff}
.fb-dark .fb-seg button.on{background:#c2557f}
.fb-tagsearch{margin:10px 0 8px}
.fb-alltags{max-height:320px;overflow-y:auto;padding:4px 2px;border-top:1px dashed var(--line);margin-top:8px}
.fb-two{display:grid;grid-template-columns:1fr;gap:12px}
.fb-actions{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.fb-reset{border:1.5px solid var(--accent);background:transparent;color:var(--accent);font:inherit;font-size:13px;font-weight:800;border-radius:999px;padding:7px 13px;cursor:pointer;min-height:36px}
.fb-summary{position:sticky;top:0;z-index:5;margin:14px 0 10px;padding:10px 12px;border-radius:14px;background:var(--roseBg);border:1px solid var(--statB);color:var(--ink);font-size:14px;line-height:1.5;overflow-wrap:anywhere}
.fb-summary b{color:var(--accent);font-weight:900}
.fb-summary .crit{color:var(--sub)}
.fb-grid{display:flex;flex-direction:column;gap:12px}
.fb-card{border:1px solid var(--secB);border-left:5px solid var(--acc);border-radius:18px;background:var(--card);padding:14px 14px 12px;box-shadow:0 2px 10px var(--shadow);display:flex;flex-direction:column;gap:8px;min-width:0}
.fb-top{display:flex;align-items:flex-start;gap:10px}
.fb-book{flex:none;width:38px;height:50px;border-radius:5px 9px 9px 5px;display:flex;align-items:center;justify-content:center;color:#ffffff;font-weight:900;font-size:17px;box-shadow:inset 4px 0 0 rgba(0,0,0,0.14)}
.fb-h{flex:1;min-width:0}
.fb-t{margin:0;font-size:16.5px;font-weight:800;line-height:1.3;color:var(--title);word-break:normal;overflow-wrap:break-word}
.fb-o{margin-top:2px;font-size:12.5px;color:var(--muted);line-height:1.4;overflow-wrap:anywhere}
.fb-pages{flex:none;align-self:flex-start;font-size:12.5px;font-weight:900;color:#ffffff;background:#0f7a70;border-radius:999px;padding:5px 10px;white-space:nowrap;line-height:1.3}
.fb-pages.none{color:var(--muted);background:var(--soft);border:1px solid var(--line);font-weight:700}
.fb-a{font-size:13px;color:var(--sub);overflow-wrap:anywhere}
.fb-a b{font-weight:700;color:var(--ink)}
.fb-badges{display:flex;flex-wrap:wrap;gap:6px}
.fb-b{font-size:11.5px;font-weight:800;border-radius:999px;padding:3px 9px;line-height:1.4}
.fb-b-done{color:var(--teal);background:var(--tealBg)}
.fb-b-genre{color:var(--rose);background:var(--roseBg)}
.fb-b-fav{color:#ffffff;background:#c2557f}
.fb-b-like{color:#9a5b00;background:#fff3dc}
.fb-dark .fb-b-like{color:#ffd28a;background:color-mix(in srgb,#d4762a 25%,BG)}
.fb-b-new{color:#3b4bb8;background:#e9ecff}
.fb-dark .fb-b-new{color:#b9c2ff;background:color-mix(in srgb,#4f6fd8 25%,BG)}
.fb-shelves{display:flex;flex-wrap:wrap;gap:6px;align-items:flex-start}
.fb-shelf{display:inline-block;font-size:12.5px;font-weight:700;color:var(--accent);text-decoration:none;border:1px solid var(--toolB);border-radius:14px;padding:5px 10px;background:var(--soft);max-width:100%;overflow-wrap:anywhere;line-height:1.35}
.fb-syn{margin:0;font-size:14px;line-height:1.6;color:var(--ink);white-space:pre-line;overflow-wrap:anywhere}
.fb-synlbl{font-size:11.5px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);margin-bottom:-4px}
.fb-more-syn{align-self:flex-start;border:0;background:transparent;color:var(--accent);font:inherit;font-size:13px;font-weight:800;padding:2px 0;cursor:pointer}
.fb-tags{display:flex;flex-wrap:wrap;gap:5px}
.fb-tag{font-size:11.5px;color:var(--muted);border:1px dashed var(--toolB);border-radius:8px;padding:2px 7px;background:transparent;font-family:inherit;cursor:pointer}
.fb-tag.on{border-style:solid;border-color:#b0446f;color:#ffffff;background:#b0446f}
.fb-cardactions{display:flex;flex-wrap:wrap;gap:6px;margin-top:2px}
.fb-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;border:1px solid #0f7a70;background:#0f7a70;color:#ffffff;font:inherit;font-size:13px;font-weight:800;border-radius:12px;padding:9px 12px;text-decoration:none;cursor:pointer;min-height:38px}
.fb-empty{padding:22px 14px;text-align:center;color:var(--muted);font-size:14.5px;border:1px dashed var(--toolB);border-radius:16px;margin-top:8px;line-height:1.5}
.fb-more{display:flex;justify-content:center;margin:14px 0 4px}
.fb-morebtn{border:0;background:#b0446f;color:#ffffff;font:inherit;font-size:14px;font-weight:800;border-radius:14px;padding:12px 18px;cursor:pointer}
.fb-note{margin:10px 2px 0;font-size:12.5px;line-height:1.5;color:var(--muted)}
.fb-foot{margin-top:22px;text-align:center;font-size:12.5px;color:var(--foot)}
@media (min-width:640px){.fb-two{grid-template-columns:1fr 1fr}}
`;
let TAGS = [];
let TAGCOUNT = [];
let SHELVES = [];
let STATUSES = [];
let BOOKS = [];
let PREVIEW = false;
let TOTAL = 0;
let PREVIEW_SYN = {};
let TAG_BY_NAME = {};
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
function urlKey(raw) {
  let s = (raw || "").trim();
  if (!s) return "";
  try {
    s = decodeURIComponent(s);
  } catch (e) {
  }
  s = s.replace(/^[a-z][a-z0-9+.-]*:\/\//i, "").split("#")[0].split("?")[0];
  s = s.replace(/^(?:www\.|m\.)/i, "").replace(/\/+$/, "");
  s = s.replace(/\/\d+(?:\.html?)?$/i, "").replace(/\.html?$/i, "").replace(/_\d+$/, "");
  const low = s.toLowerCase();
  const at = low.indexOf("52shuku.net/");
  if (at >= 0) s = s.slice(at + "52shuku.net/".length);
  return s.toLowerCase().replace(/^\/+/, "");
}
function looksLikeUrl(q) {
  const s = q.trim();
  return /52shuku/i.test(s) || /^https?:\/\//i.test(s) || /\.html?(\?|#|$)/i.test(s);
}
function hostLabel(u) {
  if (u.indexOf("52shuku.net") >= 0) return "Baca di 52shuku \u2197";
  if (u.indexOf("novelupdates.com") >= 0) return "Lihat di NovelUpdates \u2197";
  if (u.indexOf("jjwxc.net") >= 0) return "Baca di JJWXC \u2197";
  return "Baca terjemahan \u2197";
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
function prepare(d) {
  TAGS = d.tags || [];
  TAGCOUNT = d.tagCounts || TAGS.map(() => 0);
  SHELVES = d.shelves || [];
  STATUSES = d.statuses || ["Tamat", "Berlanjut", "Dihentikan"];
  PREVIEW = !!d.preview;
  PREVIEW_SYN = d.syn || {};
  TOTAL = d.total || (d.books || []).length;
  TAG_BY_NAME = {};
  TAGS.forEach((t, i) => {
    TAG_BY_NAME[t] = i;
  });
  const authors = d.authors || [];
  const genres = d.genres || [];
  BOOKS = (d.books || []).map((r, i) => {
    const ex = r[13] || {};
    const alt = ex.alt || [];
    const tg = r[8] || [];
    const a = authors[r[2]] || "";
    const g = genres[r[3]] || "";
    const hay = norm([r[0], r[1], a, g, alt.join(" "), tg.map((x) => TAGS[x]).join(" "), r[10] || ""].join("  "));
    const p = r[4] || 0;
    const c = ex.c || 0;
    const book = {
      i,
      t: r[0] || "",
      o: r[1] || "",
      a,
      g,
      p,
      c,
      l: r[5] || 0,
      f: r[6] || 0,
      st: r[7] || 0,
      tg,
      sh: r[9] || [],
      u: r[10] || "",
      sid: r[11] || "",
      n: r[12] || 0,
      alt,
      hay,
      len: p || c,
      era: []
    };
    book.era = erasOf(book);
    return book;
  });
}
function useThemeCss() {
  const theme = useGrokTheme();
  const css = CSS.replace(/BG/g, theme.bg.base).replace(/INK/g, theme.text.primary).replace(/CARD/g, theme.bg.elevated).replace(/SUBTLE/g, theme.bg.subtle).replace(/SUB\b/g, theme.text.secondary).replace(/BORDER/g, theme.border.default);
  return { dark: theme.kind === "dark", css };
}
function SearchBox(props) {
  const ref = useRef(null);
  return jsxDEV("div", { className: props.small ? "fb-searchbox sm" : "fb-searchbox", children: [
    jsxDEV("span", { className: "fb-ico", "aria-hidden": "true", children: "\u2315" }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 282,
      columnNumber: 7
    }, this),
    jsxDEV(
      "input",
      {
        ref,
        className: "fb-input",
        type: "search",
        inputMode: "search",
        autoComplete: "off",
        autoCorrect: "off",
        spellCheck: false,
        "aria-label": props.label,
        placeholder: props.placeholder,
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
        lineNumber: 283,
        columnNumber: 7
      },
      this
    ),
    props.value ? jsxDEV("button", { type: "button", className: "fb-clear", "aria-label": "Hapus teks", onClick: () => {
      props.onChange("");
      if (ref.current) ref.current.focus();
    }, children: "\xD7" }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 298,
      columnNumber: 9
    }, this) : null
  ] }, void 0, true, {
    fileName: "source.canvas.tsx",
    lineNumber: 281,
    columnNumber: 5
  }, this);
}
function LoadedApp() {
  const { dark, css } = useThemeCss();
  const [q, setQ] = useState("");
  const [preset, setPreset] = useState("all");
  const [minS, setMinS] = useState("");
  const [maxS, setMaxS] = useState("");
  const [sel, setSel] = useState([]);
  const [latar, setLatar] = useState([]);
  const [mode, setMode] = useState("and");
  const [tagQ, setTagQ] = useState("");
  const [showAll, setShowAll] = useState(false);
  const [status, setStatus] = useState(-1);
  const [favOnly, setFavOnly] = useState(false);
  const [sort, setSort] = useState("tebal");
  const [seed, setSeed] = useState(1);
  const [limit, setLimit] = useState(BATCH);
  const [full, setFull] = useState(PREVIEW ? PREVIEW_SYN : null);
  const [openSyn, setOpenSyn] = useState({});
  useEffect(() => {
    let alive = true;
    loadFullSynopses().then((d) => {
      if (!alive || !d) return;
      setFull(Object.assign({}, d.byId || d));
    }).catch(() => {
    });
    return () => {
      alive = false;
    };
  }, []);
  const minN = minS.trim() === "" ? null : parseInt(minS, 10);
  const maxN = maxS.trim() === "" ? null : parseInt(maxS, 10);
  function applyPreset(p) {
    setPreset(p);
    setLimit(BATCH);
    if (p === "all") {
      setMinS("");
      setMaxS("");
    } else if (p === "1-100") {
      setMinS("1");
      setMaxS("100");
    } else if (p === "100-200") {
      setMinS("100");
      setMaxS("200");
    } else if (p === "200+") {
      setMinS("200");
      setMaxS("");
    } else if (p === "300+") {
      setMinS("300");
      setMaxS("");
    } else if (p === "500+") {
      setMinS("500");
      setMaxS("");
    }
  }
  function onMin(v) {
    setMinS(v.replace(/[^\d]/g, ""));
    setPreset("custom");
    setLimit(BATCH);
  }
  function onMax(v) {
    setMaxS(v.replace(/[^\d]/g, ""));
    setPreset("custom");
    setLimit(BATCH);
  }
  function toggleTag(i) {
    setSel((cur) => cur.indexOf(i) >= 0 ? cur.filter((x) => x !== i) : cur.concat([i]));
    setLimit(BATCH);
  }
  function toggleLatar(id) {
    if (id === "semua") setLatar([]);
    else setLatar((cur) => cur.indexOf(id) >= 0 ? cur.filter((x) => x !== id) : cur.concat([id]));
    setLimit(BATCH);
  }
  const active = q.trim() !== "" || minN !== null || maxN !== null || sel.length > 0 || latar.length > 0 || status >= 0 || favOnly || sort !== "tebal";
  function resetAll() {
    setQ("");
    setPreset("all");
    setMinS("");
    setMaxS("");
    setSel([]);
    setLatar([]);
    setMode("and");
    setTagQ("");
    setStatus(-1);
    setFavOnly(false);
    setSort("tebal");
    setLimit(BATCH);
  }
  const results = useMemo(() => {
    const kw = q.trim();
    const isUrl = looksLikeUrl(kw);
    const key = isUrl ? urlKey(kw) : "";
    const words = isUrl ? [] : norm(kw).split(" ").filter(Boolean);
    const out = [];
    for (const b of BOOKS) {
      if (minN !== null && !(b.len >= minN)) continue;
      if (maxN !== null && !(b.len > 0 && b.len <= maxN)) continue;
      if ((minN !== null || maxN !== null) && !b.len) continue;
      if (status >= 0 && b.st !== status) continue;
      if (favOnly && !b.f) continue;
      if (latar.length && !latar.some((id) => b.era.indexOf(id) >= 0)) continue;
      if (sel.length) {
        if (mode === "and") {
          if (!sel.every((t) => b.tg.indexOf(t) >= 0)) continue;
        } else if (!sel.some((t) => b.tg.indexOf(t) >= 0)) continue;
      }
      if (isUrl) {
        const bk = urlKey(b.u);
        if (!key || !(bk === key || bk.endsWith("/" + key) || b.hay.indexOf(key) >= 0)) continue;
      } else if (words.length) {
        if (!words.every((w) => b.hay.indexOf(w) >= 0)) continue;
      }
      out.push(b);
    }
    const byTitle = (x, y) => x.t.localeCompare(y.t, "id");
    if (sort === "tebal") out.sort((x, y) => y.len - x.len || y.l - x.l || byTitle(x, y));
    else if (sort === "suka") out.sort((x, y) => y.l - x.l || (x.f || 99999) - (y.f || 99999) || y.len - x.len || byTitle(x, y));
    else if (sort === "baru") out.sort((x, y) => y.n - x.n || (y.f ? 0 : 1) - (x.f ? 0 : 1) || y.l - x.l || byTitle(x, y));
    else if (sort === "az") out.sort(byTitle);
    else if (sort === "acak") {
      const rnd = (i) => {
        let x = (i + 1) * 2654435761 + seed * 40503;
        x = (x ^ x >>> 13) >>> 0;
        x = Math.imul(x, 1274126177) >>> 0;
        return (x ^ x >>> 16) >>> 0;
      };
      out.sort((x, y) => rnd(x.i) - rnd(y.i) || x.i - y.i);
    }
    return out;
  }, [q, minN, maxN, sel, latar, mode, status, favOnly, sort, seed]);
  const criteria = [];
  if (minN !== null && maxN !== null) criteria.push("Halaman " + fmt(minN) + "\u2013" + fmt(maxN));
  else if (minN !== null) criteria.push("Halaman " + fmt(minN) + "+");
  else if (maxN !== null) criteria.push("Halaman maks " + fmt(maxN));
  if (latar.length) criteria.push(latar.map((id) => (LATARS.find((l) => l.id === id) || LATARS[0]).label).join(" / "));
  if (sel.length) criteria.push(sel.map((t) => tagLabel(TAGS[t])).join(mode === "and" ? " + " : " / "));
  if (status >= 0) criteria.push(STATUSES[status]);
  if (favOnly) criteria.push("Hanya Favorit Baihe Link");
  if (q.trim()) criteria.push("kata \u201C" + q.trim() + "\u201D");
  const featured = FEATURED.filter((n) => TAG_BY_NAME[n] !== void 0).map((n) => TAG_BY_NAME[n]);
  const tagNQ = norm(tagQ);
  const allTags = useMemo(() => {
    const idx = TAGS.map((_, i) => i).filter((i) => TAGCOUNT[i] > 0 && ERA_HIDE.indexOf(TAGS[i]) < 0);
    idx.sort((x, y) => TAGCOUNT[y] - TAGCOUNT[x] || TAGS[x].localeCompare(TAGS[y], "id"));
    if (!tagNQ) return idx;
    return idx.filter((i) => norm(TAGS[i]).indexOf(tagNQ) >= 0 || norm(tagLabel(TAGS[i])).indexOf(tagNQ) >= 0);
  }, [tagNQ]);
  const shownTags = tagNQ ? allTags : featured;
  function passesBase(b) {
    const kw = q.trim();
    const isUrl = looksLikeUrl(kw);
    const key = isUrl ? urlKey(kw) : "";
    const words = isUrl ? [] : norm(kw).split(" ").filter(Boolean);
    if (minN !== null && !(b.len >= minN)) return false;
    if (maxN !== null && !(b.len > 0 && b.len <= maxN)) return false;
    if ((minN !== null || maxN !== null) && !b.len) return false;
    if (status >= 0 && b.st !== status) return false;
    if (favOnly && !b.f) return false;
    if (isUrl) {
      const bk = urlKey(b.u);
      if (!key || !(bk === key || bk.endsWith("/" + key) || b.hay.indexOf(key) >= 0)) return false;
    } else if (words.length) {
      if (!words.every((w) => b.hay.indexOf(w) >= 0)) return false;
    }
    return true;
  }
  function passesGenres(b) {
    if (!sel.length) return true;
    if (mode === "and") return sel.every((t) => b.tg.indexOf(t) >= 0);
    return sel.some((t) => b.tg.indexOf(t) >= 0);
  }
  function passesLatar(b) {
    if (!latar.length) return true;
    return latar.some((id) => b.era.indexOf(id) >= 0);
  }
  const latarCounts = useMemo(() => {
    const c = { semua: 0 };
    for (const l of LATARS) if (l.id !== "semua") c[l.id] = 0;
    for (const b of BOOKS) {
      if (!passesBase(b) || !passesGenres(b)) continue;
      c.semua += 1;
      for (const id of b.era) if (c[id] !== void 0) c[id] += 1;
    }
    return c;
  }, [q, minN, maxN, sel, mode, status, favOnly]);
  const genreCounts = useMemo(() => {
    const c = {};
    for (const b of BOOKS) {
      if (!passesBase(b) || !passesLatar(b)) continue;
      if (mode === "and" && sel.length && !sel.every((t) => b.tg.indexOf(t) >= 0)) continue;
      for (const t of b.tg) c[t] = (c[t] || 0) + 1;
    }
    return c;
  }, [q, minN, maxN, sel, latar, mode, status, favOnly]);
  const visible = results.slice(0, limit);
  const favCount = useMemo(() => BOOKS.filter((b) => b.f).length, []);
  const presets = [["all", "Semua"], ["1-100", "1\u2013100"], ["100-200", "100\u2013200"], ["200+", "200+"], ["300+", "300+"], ["500+", "500+"]];
  const sorts = [["tebal", "Tertebal"], ["suka", "Terbanyak Disukai"], ["baru", "Terbaru"], ["az", "Judul A\u2013Z"], ["acak", "Acak"]];
  return jsxDEV("div", { className: dark ? "fb-root fb-dark" : "fb-root", children: [
    jsxDEV("style", { children: css }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 477,
      columnNumber: 7
    }, this),
    jsxDEV("div", { className: "fb-wrap", children: [
      jsxDEV("header", { className: "fb-hero", children: [
        jsxDEV("div", { className: "fb-kicker", children: "Koleksi Baihe \xB7 Alat Pencari" }, void 0, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 480,
          columnNumber: 11
        }, this),
        jsxDEV("h1", { className: "fb-title", children: "Pencari Novel Berfilter" }, void 0, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 481,
          columnNumber: 11
        }, this),
        jsxDEV("p", { className: "fb-sub", children: "Pilih kriteria bacaanmu \u2014 misalnya jumlah halaman, genre, dan trope seperti Kiamat + ABO \u2014 lalu daftar novel yang cocok langsung muncul lengkap dengan sinopsis panjang bahasa Indonesia." }, void 0, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 482,
          columnNumber: 11
        }, this),
        jsxDEV("div", { className: "fb-stats", children: [
          jsxDEV("div", { className: "fb-stat", children: [
            jsxDEV("b", { children: fmt(TOTAL) }, void 0, false, {
              fileName: "source.canvas.tsx",
              lineNumber: 484,
              columnNumber: 38
            }, this),
            jsxDEV("span", { children: "novel terindeks" }, void 0, false, {
              fileName: "source.canvas.tsx",
              lineNumber: 484,
              columnNumber: 57
            }, this)
          ] }, void 0, true, {
            fileName: "source.canvas.tsx",
            lineNumber: 484,
            columnNumber: 13
          }, this),
          jsxDEV("div", { className: "fb-stat", children: [
            jsxDEV("b", { children: fmt(favCount) }, void 0, false, {
              fileName: "source.canvas.tsx",
              lineNumber: 485,
              columnNumber: 38
            }, this),
            jsxDEV("span", { children: "di Favorit Baihe Link" }, void 0, false, {
              fileName: "source.canvas.tsx",
              lineNumber: 485,
              columnNumber: 60
            }, this)
          ] }, void 0, true, {
            fileName: "source.canvas.tsx",
            lineNumber: 485,
            columnNumber: 13
          }, this),
          jsxDEV("div", { className: "fb-stat", children: [
            jsxDEV("b", { children: fmt(PREVIEW ? 931 : TAGS.length) }, void 0, false, {
              fileName: "source.canvas.tsx",
              lineNumber: 486,
              columnNumber: 38
            }, this),
            jsxDEV("span", { children: "genre & trope" }, void 0, false, {
              fileName: "source.canvas.tsx",
              lineNumber: 486,
              columnNumber: 79
            }, this)
          ] }, void 0, true, {
            fileName: "source.canvas.tsx",
            lineNumber: 486,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "source.canvas.tsx",
          lineNumber: 483,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "source.canvas.tsx",
        lineNumber: 479,
        columnNumber: 9
      }, this),
      jsxDEV("a", { className: "fb-back", href: HOME, target: "_top", children: "\u2039 Kembali ke Beranda Koleksi Baihe" }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 489,
        columnNumber: 9
      }, this),
      PREVIEW ? jsxDEV("p", { className: "fb-note", children: "Pratinjau: hanya contoh sebagian novel. Versi lengkap terbuka di situs Koleksi Baihe." }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 490,
        columnNumber: 20
      }, this) : null,
      jsxDEV("div", { className: "fb-panel", children: [
        jsxDEV("div", { className: "fb-block", children: [
          jsxDEV("div", { className: "fb-label", children: [
            "Kata kunci ",
            jsxDEV("small", { children: "opsional" }, void 0, false, {
              fileName: "source.canvas.tsx",
              lineNumber: 494,
              columnNumber: 50
            }, this)
          ] }, void 0, true, {
            fileName: "source.canvas.tsx",
            lineNumber: 494,
            columnNumber: 13
          }, this),
          jsxDEV(SearchBox, { value: q, onChange: (v) => {
            setQ(v);
            setLimit(BATCH);
          }, placeholder: "Cari kata di judul, penulis, atau tag...", label: "Kata kunci" }, void 0, false, {
            fileName: "source.canvas.tsx",
            lineNumber: 495,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "source.canvas.tsx",
          lineNumber: 493,
          columnNumber: 11
        }, this),
        jsxDEV("div", { className: "fb-block", children: [
          jsxDEV("div", { className: "fb-label", children: "Jumlah Halaman" }, void 0, false, {
            fileName: "source.canvas.tsx",
            lineNumber: 499,
            columnNumber: 13
          }, this),
          jsxDEV("div", { className: "fb-pills", children: presets.map(([k, label]) => jsxDEV("button", { type: "button", className: preset === k ? "fb-chip page on" : "fb-chip page", onClick: () => applyPreset(k), children: label }, k, false, {
            fileName: "source.canvas.tsx",
            lineNumber: 502,
            columnNumber: 17
          }, this)) }, void 0, false, {
            fileName: "source.canvas.tsx",
            lineNumber: 500,
            columnNumber: 13
          }, this),
          jsxDEV("div", { className: "fb-range", children: [
            jsxDEV("label", { children: [
              "Min ",
              jsxDEV("input", { className: "fb-num", inputMode: "numeric", pattern: "[0-9]*", placeholder: "mis. 200", value: minS, onChange: (e) => onMin(e.target.value) }, void 0, false, {
                fileName: "source.canvas.tsx",
                lineNumber: 506,
                columnNumber: 26
              }, this)
            ] }, void 0, true, {
              fileName: "source.canvas.tsx",
              lineNumber: 506,
              columnNumber: 15
            }, this),
            jsxDEV("span", { className: "dash", children: "\u2013" }, void 0, false, {
              fileName: "source.canvas.tsx",
              lineNumber: 507,
              columnNumber: 15
            }, this),
            jsxDEV("label", { children: [
              "Maks ",
              jsxDEV("input", { className: "fb-num", inputMode: "numeric", pattern: "[0-9]*", placeholder: "bebas", value: maxS, onChange: (e) => onMax(e.target.value) }, void 0, false, {
                fileName: "source.canvas.tsx",
                lineNumber: 508,
                columnNumber: 27
              }, this)
            ] }, void 0, true, {
              fileName: "source.canvas.tsx",
              lineNumber: 508,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "source.canvas.tsx",
            lineNumber: 505,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "source.canvas.tsx",
          lineNumber: 498,
          columnNumber: 11
        }, this),
        jsxDEV("div", { className: "fb-block", children: [
          jsxDEV("div", { className: "fb-label", children: [
            "Latar / Era ",
            jsxDEV("small", { children: "boleh pilih lebih dari satu" }, void 0, false, {
              fileName: "source.canvas.tsx",
              lineNumber: 513,
              columnNumber: 51
            }, this),
            jsxDEV("button", { type: "button", className: "fb-reset", onClick: resetAll, children: "Reset" }, void 0, false, {
              fileName: "source.canvas.tsx",
              lineNumber: 514,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "source.canvas.tsx",
            lineNumber: 513,
            columnNumber: 13
          }, this),
          jsxDEV("div", { className: "fb-pills", children: LATARS.map((l) => {
            const on = l.id === "semua" ? latar.length === 0 : latar.indexOf(l.id) >= 0;
            return jsxDEV("button", { type: "button", className: on ? "fb-chip latar on" : "fb-chip latar", "aria-pressed": on, "data-latar": l.id, onClick: () => toggleLatar(l.id), children: [
              jsxDEV("span", { className: "emo", "aria-hidden": "true", children: l.emo }, void 0, false, {
                fileName: "source.canvas.tsx",
                lineNumber: 521,
                columnNumber: 21
              }, this),
              l.label,
              jsxDEV("span", { className: "cnt", children: fmt(latarCounts[l.id] || 0) }, void 0, false, {
                fileName: "source.canvas.tsx",
                lineNumber: 521,
                columnNumber: 85
              }, this)
            ] }, l.id, true, {
              fileName: "source.canvas.tsx",
              lineNumber: 520,
              columnNumber: 19
            }, this);
          }) }, void 0, false, {
            fileName: "source.canvas.tsx",
            lineNumber: 516,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "source.canvas.tsx",
          lineNumber: 512,
          columnNumber: 11
        }, this),
        jsxDEV("div", { className: "fb-block", children: [
          jsxDEV("div", { className: "fb-label", children: [
            "Genre & Trope ",
            jsxDEV("small", { children: "bisa gabung beberapa" }, void 0, false, {
              fileName: "source.canvas.tsx",
              lineNumber: 529,
              columnNumber: 53
            }, this)
          ] }, void 0, true, {
            fileName: "source.canvas.tsx",
            lineNumber: 529,
            columnNumber: 13
          }, this),
          sel.length ? jsxDEV("div", { className: "fb-selected", children: sel.map((t) => jsxDEV("button", { type: "button", className: "fb-sel", onClick: () => toggleTag(t), "aria-label": "Hapus tag " + tagLabel(TAGS[t]), children: [
            tagLabel(TAGS[t]),
            " ",
            jsxDEV("span", { children: "\xD7" }, void 0, false, {
              fileName: "source.canvas.tsx",
              lineNumber: 533,
              columnNumber: 163
            }, this)
          ] }, t, true, {
            fileName: "source.canvas.tsx",
            lineNumber: 533,
            columnNumber: 19
          }, this)) }, void 0, false, {
            fileName: "source.canvas.tsx",
            lineNumber: 531,
            columnNumber: 15
          }, this) : null,
          jsxDEV("div", { className: "fb-pills", children: [
            shownTags.map((t) => jsxDEV("button", { type: "button", className: sel.indexOf(t) >= 0 ? "fb-chip tag on" : "fb-chip tag", onClick: () => toggleTag(t), children: [
              jsxDEV("span", { className: "emo", "aria-hidden": "true", children: tagEmo(TAGS[t]) }, void 0, false, {
                fileName: "source.canvas.tsx",
                lineNumber: 539,
                columnNumber: 143
              }, this),
              tagLabel(TAGS[t]),
              jsxDEV("span", { className: "cnt", children: fmt(genreCounts[t] || 0) }, void 0, false, {
                fileName: "source.canvas.tsx",
                lineNumber: 539,
                columnNumber: 227
              }, this)
            ] }, t, true, {
              fileName: "source.canvas.tsx",
              lineNumber: 539,
              columnNumber: 17
            }, this)),
            tagNQ && !allTags.length ? jsxDEV("span", { className: "fb-note", children: "Tidak ada tag yang cocok." }, void 0, false, {
              fileName: "source.canvas.tsx",
              lineNumber: 541,
              columnNumber: 43
            }, this) : null
          ] }, void 0, true, {
            fileName: "source.canvas.tsx",
            lineNumber: 537,
            columnNumber: 13
          }, this),
          jsxDEV("div", { className: "fb-tagsearch", children: jsxDEV(SearchBox, { small: true, value: tagQ, onChange: (v) => {
            setTagQ(v);
            if (v) setShowAll(true);
          }, placeholder: "Cari tag...", label: "Cari tag" }, void 0, false, {
            fileName: "source.canvas.tsx",
            lineNumber: 544,
            columnNumber: 15
          }, this) }, void 0, false, {
            fileName: "source.canvas.tsx",
            lineNumber: 543,
            columnNumber: 13
          }, this),
          !tagNQ ? showAll ? jsxDEV("div", { className: "fb-alltags", children: jsxDEV("div", { className: "fb-pills", children: allTags.filter((t) => featured.indexOf(t) < 0).map((t) => jsxDEV("button", { type: "button", className: sel.indexOf(t) >= 0 ? "fb-chip tag on" : "fb-chip tag", onClick: () => toggleTag(t), children: [
            jsxDEV("span", { className: "emo", "aria-hidden": "true", children: tagEmo(TAGS[t]) }, void 0, false, {
              fileName: "source.canvas.tsx",
              lineNumber: 551,
              columnNumber: 149
            }, this),
            tagLabel(TAGS[t]),
            jsxDEV("span", { className: "cnt", children: fmt(genreCounts[t] || 0) }, void 0, false, {
              fileName: "source.canvas.tsx",
              lineNumber: 551,
              columnNumber: 233
            }, this)
          ] }, t, true, {
            fileName: "source.canvas.tsx",
            lineNumber: 551,
            columnNumber: 23
          }, this)) }, void 0, false, {
            fileName: "source.canvas.tsx",
            lineNumber: 549,
            columnNumber: 19
          }, this) }, void 0, false, {
            fileName: "source.canvas.tsx",
            lineNumber: 548,
            columnNumber: 17
          }, this) : null : null,
          !tagNQ ? jsxDEV("div", { className: "fb-pills", style: { marginTop: 8 }, children: jsxDEV("button", { type: "button", className: "fb-chip ghost", onClick: () => setShowAll(!showAll), children: showAll ? "Sembunyikan tag lainnya" : "Lihat semua tag (" + fmt(allTags.length) + ")" }, void 0, false, {
            fileName: "source.canvas.tsx",
            lineNumber: 559,
            columnNumber: 17
          }, this) }, void 0, false, {
            fileName: "source.canvas.tsx",
            lineNumber: 558,
            columnNumber: 15
          }, this) : null,
          sel.length > 1 ? jsxDEV("div", { className: "fb-mode", children: jsxDEV("div", { className: "fb-seg", role: "group", "aria-label": "Mode gabungan tag", children: [
            jsxDEV("button", { type: "button", className: mode === "and" ? "on" : "", onClick: () => {
              setMode("and");
              setLimit(BATCH);
            }, children: "Cocok semua tag (DAN)" }, void 0, false, {
              fileName: "source.canvas.tsx",
              lineNumber: 565,
              columnNumber: 19
            }, this),
            jsxDEV("button", { type: "button", className: mode === "or" ? "on" : "", onClick: () => {
              setMode("or");
              setLimit(BATCH);
            }, children: "Salah satu tag (ATAU)" }, void 0, false, {
              fileName: "source.canvas.tsx",
              lineNumber: 566,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "source.canvas.tsx",
            lineNumber: 564,
            columnNumber: 17
          }, this) }, void 0, false, {
            fileName: "source.canvas.tsx",
            lineNumber: 563,
            columnNumber: 15
          }, this) : null
        ] }, void 0, true, {
          fileName: "source.canvas.tsx",
          lineNumber: 528,
          columnNumber: 11
        }, this),
        jsxDEV("div", { className: "fb-block fb-two", style: { display: "grid" }, children: [
          jsxDEV("div", { children: [
            jsxDEV("div", { className: "fb-label", children: "Status" }, void 0, false, {
              fileName: "source.canvas.tsx",
              lineNumber: 574,
              columnNumber: 15
            }, this),
            jsxDEV("div", { className: "fb-pills", children: [
              jsxDEV("button", { type: "button", className: status < 0 ? "fb-chip on" : "fb-chip", onClick: () => {
                setStatus(-1);
                setLimit(BATCH);
              }, children: "Semua" }, void 0, false, {
                fileName: "source.canvas.tsx",
                lineNumber: 576,
                columnNumber: 17
              }, this),
              STATUSES.slice(0, 2).map((s, i) => jsxDEV("button", { type: "button", className: status === i ? "fb-chip on" : "fb-chip", onClick: () => {
                setStatus(i);
                setLimit(BATCH);
              }, children: s }, s, false, {
                fileName: "source.canvas.tsx",
                lineNumber: 578,
                columnNumber: 19
              }, this))
            ] }, void 0, true, {
              fileName: "source.canvas.tsx",
              lineNumber: 575,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "source.canvas.tsx",
            lineNumber: 573,
            columnNumber: 13
          }, this),
          jsxDEV("div", { children: [
            jsxDEV("div", { className: "fb-label", children: "Sumber" }, void 0, false, {
              fileName: "source.canvas.tsx",
              lineNumber: 583,
              columnNumber: 15
            }, this),
            jsxDEV("div", { className: "fb-pills", children: [
              jsxDEV("button", { type: "button", className: !favOnly ? "fb-chip on" : "fb-chip", onClick: () => {
                setFavOnly(false);
                setLimit(BATCH);
              }, children: "Semua Koleksi" }, void 0, false, {
                fileName: "source.canvas.tsx",
                lineNumber: 585,
                columnNumber: 17
              }, this),
              jsxDEV("button", { type: "button", className: favOnly ? "fb-chip on" : "fb-chip", onClick: () => {
                setFavOnly(true);
                setLimit(BATCH);
              }, children: "Hanya Favorit Baihe Link" }, void 0, false, {
                fileName: "source.canvas.tsx",
                lineNumber: 586,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "source.canvas.tsx",
              lineNumber: 584,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "source.canvas.tsx",
            lineNumber: 582,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "source.canvas.tsx",
          lineNumber: 572,
          columnNumber: 11
        }, this),
        jsxDEV("div", { className: "fb-block", children: [
          jsxDEV("div", { className: "fb-label", children: "Urutkan" }, void 0, false, {
            fileName: "source.canvas.tsx",
            lineNumber: 592,
            columnNumber: 13
          }, this),
          jsxDEV("div", { className: "fb-actions", children: [
            jsxDEV("div", { className: "fb-pills", children: sorts.map(([k, label]) => jsxDEV("button", { type: "button", className: sort === k ? "fb-chip on" : "fb-chip", onClick: () => {
              if (k === "acak" && sort === "acak") setSeed(seed + 1);
              setSort(k);
              setLimit(BATCH);
            }, children: k === "acak" && sort === "acak" ? "Acak \u21BB" : label }, k, false, {
              fileName: "source.canvas.tsx",
              lineNumber: 596,
              columnNumber: 19
            }, this)) }, void 0, false, {
              fileName: "source.canvas.tsx",
              lineNumber: 594,
              columnNumber: 15
            }, this),
            active ? jsxDEV("button", { type: "button", className: "fb-reset", onClick: resetAll, children: "Reset semua filter" }, void 0, false, {
              fileName: "source.canvas.tsx",
              lineNumber: 599,
              columnNumber: 25
            }, this) : null
          ] }, void 0, true, {
            fileName: "source.canvas.tsx",
            lineNumber: 593,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "source.canvas.tsx",
          lineNumber: 591,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "source.canvas.tsx",
        lineNumber: 492,
        columnNumber: 9
      }, this),
      jsxDEV("div", { className: "fb-summary", "aria-live": "polite", children: [
        "Ditemukan ",
        jsxDEV("b", { children: [
          fmt(results.length),
          " novel"
        ] }, void 0, true, {
          fileName: "source.canvas.tsx",
          lineNumber: 605,
          columnNumber: 21
        }, this),
        " ",
        criteria.length ? jsxDEV("span", { className: "crit", children: [
          "sesuai filter (",
          criteria.join(", "),
          ")"
        ] }, void 0, true, {
          fileName: "source.canvas.tsx",
          lineNumber: 605,
          columnNumber: 75
        }, this) : jsxDEV("span", { className: "crit", children: "di seluruh koleksi" }, void 0, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 605,
          columnNumber: 145
        }, this),
        results.length > visible.length ? jsxDEV("span", { className: "crit", children: [
          " \xB7 menampilkan ",
          fmt(visible.length)
        ] }, void 0, true, {
          fileName: "source.canvas.tsx",
          lineNumber: 606,
          columnNumber: 46
        }, this) : null
      ] }, void 0, true, {
        fileName: "source.canvas.tsx",
        lineNumber: 604,
        columnNumber: 9
      }, this),
      results.length ? jsxDEV("div", { className: "fb-grid", children: visible.map((b) => jsxDEV(NovelCard, { b, full, sel, onTag: toggleTag, open: !!openSyn[b.i], toggle: () => setOpenSyn(Object.assign({}, openSyn, { [b.i]: !openSyn[b.i] })) }, b.i, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 612,
        columnNumber: 15
      }, this)) }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 610,
        columnNumber: 11
      }, this) : jsxDEV("div", { className: "fb-empty", children: "Tidak ada novel yang cocok dengan filter ini. Coba kurangi tag, ubah rentang halaman, atau tekan \u201CReset semua filter\u201D." }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 616,
        columnNumber: 11
      }, this),
      results.length > visible.length ? jsxDEV("div", { className: "fb-more", children: jsxDEV("button", { type: "button", className: "fb-morebtn", onClick: () => setLimit(limit + BATCH), children: [
        "Muat ",
        Math.min(BATCH, results.length - visible.length),
        " novel lagi"
      ] }, void 0, true, {
        fileName: "source.canvas.tsx",
        lineNumber: 619,
        columnNumber: 36
      }, this) }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 619,
        columnNumber: 11
      }, this) : null,
      jsxDEV("div", { className: "fb-foot", children: "Koleksi Baihe \xB7 Pencari Novel Berfilter" }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 621,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "source.canvas.tsx",
      lineNumber: 478,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "source.canvas.tsx",
    lineNumber: 476,
    columnNumber: 5
  }, this);
}
function NovelCard(props) {
  const { b, full, sel } = props;
  const color = coverColor(b.t);
  const syn = full && typeof full[b.sid] === "string" ? full[b.sid] : "";
  const paras = syn.split(/\n\s*\n/).filter((x) => x.trim());
  const long = syn.length > 700 || paras.length > 1;
  const shown = !long || props.open ? syn : (paras[0] || syn).slice(0, 700) + ((paras[0] || syn).length > 700 ? "\u2026" : "");
  const pageLabel = b.p ? fmt(b.p) + " halaman" : b.c ? fmt(b.c) + " bab" : "Halaman ?";
  const shelves = b.sh.slice().sort((x, y) => (SHELVES[x[0]] && SHELVES[x[0]][2] === "fav" ? 0 : 1) - (SHELVES[y[0]] && SHELVES[y[0]][2] === "fav" ? 0 : 1));
  return jsxDEV("article", { className: "fb-card", style: { ["--acc"]: color }, children: [
    jsxDEV("div", { className: "fb-top", children: [
      jsxDEV("span", { className: "fb-book", style: { background: color }, "aria-hidden": "true", children: initial(b.t) }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 639,
        columnNumber: 9
      }, this),
      jsxDEV("div", { className: "fb-h", children: [
        jsxDEV("h3", { className: "fb-t", children: b.t }, void 0, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 641,
          columnNumber: 11
        }, this),
        b.o ? jsxDEV("div", { className: "fb-o", children: b.o }, void 0, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 642,
          columnNumber: 18
        }, this) : null
      ] }, void 0, true, {
        fileName: "source.canvas.tsx",
        lineNumber: 640,
        columnNumber: 9
      }, this),
      jsxDEV("span", { className: b.p || b.c ? "fb-pages" : "fb-pages none", children: pageLabel }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 644,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "source.canvas.tsx",
      lineNumber: 638,
      columnNumber: 7
    }, this),
    jsxDEV("div", { className: "fb-a", children: [
      "Penulis: ",
      jsxDEV("b", { children: b.a || "Tidak tercatat" }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 646,
        columnNumber: 38
      }, this)
    ] }, void 0, true, {
      fileName: "source.canvas.tsx",
      lineNumber: 646,
      columnNumber: 7
    }, this),
    jsxDEV("div", { className: "fb-badges", children: [
      jsxDEV("span", { className: "fb-b fb-b-done", children: STATUSES[b.st] || "Tamat" }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 648,
        columnNumber: 9
      }, this),
      b.g ? jsxDEV("span", { className: "fb-b fb-b-genre", children: b.g }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 649,
        columnNumber: 16
      }, this) : null,
      b.f ? jsxDEV("span", { className: "fb-b fb-b-fav", children: [
        "Favorit #",
        fmt(b.f)
      ] }, void 0, true, {
        fileName: "source.canvas.tsx",
        lineNumber: 650,
        columnNumber: 16
      }, this) : null,
      b.l ? jsxDEV("span", { className: "fb-b fb-b-like", children: [
        fmt(b.l),
        " suka"
      ] }, void 0, true, {
        fileName: "source.canvas.tsx",
        lineNumber: 651,
        columnNumber: 16
      }, this) : null,
      b.n ? jsxDEV("span", { className: "fb-b fb-b-new", children: "Terbaru" }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 652,
        columnNumber: 16
      }, this) : null
    ] }, void 0, true, {
      fileName: "source.canvas.tsx",
      lineNumber: 647,
      columnNumber: 7
    }, this),
    b.tg.length ? jsxDEV("div", { className: "fb-tags", children: b.tg.map((t) => jsxDEV("button", { type: "button", className: sel.indexOf(t) >= 0 ? "fb-tag on" : "fb-tag", onClick: () => props.onTag(t), children: TAGS[t] }, t, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 657,
      columnNumber: 13
    }, this)) }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 655,
      columnNumber: 9
    }, this) : null,
    shelves.length ? jsxDEV("div", { className: "fb-shelves", children: shelves.map((s) => jsxDEV("a", { className: "fb-shelf", href: STORE + (SHELVES[s[0]] ? SHELVES[s[0]][0] : ""), target: "_top", children: [
      SHELVES[s[0]] ? SHELVES[s[0]][1] : "Rak",
      s[1] ? " \xB7 " + s[1] : "",
      "\xA0\u2192"
    ] }, s[0], true, {
      fileName: "source.canvas.tsx",
      lineNumber: 664,
      columnNumber: 13
    }, this)) }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 662,
      columnNumber: 9
    }, this) : null,
    syn ? jsxDEV("div", { children: [
      jsxDEV("div", { className: "fb-synlbl", children: "Sinopsis" }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 670,
        columnNumber: 11
      }, this),
      jsxDEV("p", { className: "fb-syn", children: shown }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 671,
        columnNumber: 11
      }, this),
      long ? jsxDEV("button", { type: "button", className: "fb-more-syn", onClick: props.toggle, children: props.open ? "Ringkas sinopsis" : "Baca sinopsis lengkap" }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 672,
        columnNumber: 19
      }, this) : null
    ] }, void 0, true, {
      fileName: "source.canvas.tsx",
      lineNumber: 669,
      columnNumber: 9
    }, this) : jsxDEV("p", { className: "fb-note", style: { margin: 0 }, children: full ? "Sinopsis belum tersedia." : "Memuat sinopsis\u2026" }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 675,
      columnNumber: 9
    }, this),
    b.u ? jsxDEV("div", { className: "fb-cardactions", children: jsxDEV("a", { className: "fb-btn", href: b.u, target: "_blank", rel: "noopener noreferrer", children: hostLabel(b.u) }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 679,
      columnNumber: 11
    }, this) }, void 0, false, {
      fileName: "source.canvas.tsx",
      lineNumber: 678,
      columnNumber: 9
    }, this) : null
  ] }, void 0, true, {
    fileName: "source.canvas.tsx",
    lineNumber: 637,
    columnNumber: 5
  }, this);
}
function App() {
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let alive = true;
    loadFilterIndex().then((d) => {
      prepare(d || JSON.parse(PREVIEW_JSON));
      if (alive) setReady(true);
    }).catch(() => {
      try {
        prepare(JSON.parse(PREVIEW_JSON));
        if (alive) setReady(true);
      } catch (e) {
        if (alive) setFailed(true);
      }
    });
    return () => {
      alive = false;
    };
  }, []);
  const { dark, css } = useThemeCss();
  if (!ready) {
    return jsxDEV("div", { className: dark ? "fb-root fb-dark" : "fb-root", children: [
      jsxDEV("style", { children: css }, void 0, false, {
        fileName: "source.canvas.tsx",
        lineNumber: 703,
        columnNumber: 9
      }, this),
      jsxDEV("div", { className: "fb-wrap", children: [
        jsxDEV("a", { className: "fb-back", href: HOME, target: "_top", children: "\u2039 Kembali ke Beranda Koleksi Baihe" }, void 0, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 705,
          columnNumber: 11
        }, this),
        jsxDEV("div", { className: "fb-empty", children: failed ? "Data koleksi gagal dimuat. Coba muat ulang halaman." : "Memuat indeks novel\u2026" }, void 0, false, {
          fileName: "source.canvas.tsx",
          lineNumber: 706,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "source.canvas.tsx",
        lineNumber: 704,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "source.canvas.tsx",
      lineNumber: 702,
      columnNumber: 7
    }, this);
  }
  return jsxDEV(LoadedApp, {}, void 0, false, {
    fileName: "source.canvas.tsx",
    lineNumber: 711,
    columnNumber: 10
  }, this);
}
export {
  App as default
};
