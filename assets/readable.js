(function () {
  "use strict";
  var self = document.currentScript;
  var base = new URL("../", self.src);
  var CARDS = ".gy-card,.fb-card,.pk-card,.xs-card,.ps-card,.ap-work,.fb-hitem,#root article";
  var SYN = ".gy-syn,.fb-syn,.pk-syn,.xs-syn,.ps-syn,.ps-snip,.ap-syn";
  var BOX = ".gy-actions,.fb-cardactions,.pk-actions,.ps-cardactions,.ap-wactions,.xs-actions,.fb-hlinks";
  var GACHA = "https://charlesskidd.github.io/baihe-gacha/";
  var lookup = null, loading = false, validIds = new Set();
  var prose = new Map(), actions = new Map();
  var timer = null, toastTimer = null;

  function clean(s) { return String(s == null ? "" : s).replace(/\s+/g, " ").trim(); }
  function str(s) { return typeof s === "string" ? s.trim() : ""; }
  function own(n) {
    var e = n && (n.nodeType === 1 ? n : n.parentElement);
    return !!(e && e.closest(".ra-prose,.ra-actions,#ra-toast"));
  }

  // Buat rentang paragraf tanpa memotong kalimat.
  function ranges(text, synopsis) {
    var out = [];
    var line = /[^\r\n]+/g, lm;
    while ((lm = line.exec(text))) {
      var start = lm.index, end = start + lm[0].length;
      while (start < end && /\s/.test(text[start])) start++;
      while (end > start && /\s/.test(text[end - 1])) end--;
      if (start >= end) continue;
      var t = text.slice(start, end);
      if (t.length <= (synopsis ? 220 : 320)) { out.push([start, end]); continue; }

      var sentences = [], last = 0, m;
      var boundary = /(?:[.!?…]+[”’"'\u00bb」』）)\]]*|[。！？]+[”’」』）)]*)/g;
      while ((m = boundary.exec(t))) {
        var after = m.index + m[0].length;
        var cjk = /^[。！？]/.test(m[0]);
        if (after < t.length && !/\s/.test(t[after]) && !cjk) continue;
        var before = t.slice(0, after);
        if (m[0] === "." && /(?:^|\s)(?:Mr|Mrs|Ms|Dr|Prof|St|No|vs|hlm|dll|dsb|dst|contoh|cth|[A-Z])\.$/.test(before)) continue;
        if (after > last) {
          sentences.push([last, after]);
          last = after;
        }
      }
      if (last < t.length && t.slice(last).trim()) sentences.push([last, t.length]);
      if (!sentences.length) { out.push([start, end]); continue; }

      var groupStart = -1, groupEnd = -1, count = 0;
      var local = [];
      function flush() {
        if (groupStart >= 0) local.push([groupStart, groupEnd]);
        groupStart = -1; count = 0;
      }
      sentences.forEach(function (s) {
        var a = start + s[0], b = start + s[1];
        while (a < b && /\s/.test(text[a])) a++;
        while (b > a && /\s/.test(text[b - 1])) b--;
        if (a >= b) return;
        if (groupStart < 0) groupStart = a;
        groupEnd = b; count++;
        var len = groupEnd - groupStart;
        if (count >= 3 || (count >= 2 && len >= 180) || len >= 260) flush();
      });
      flush();
      out.push.apply(out, local);
    }
    return out;
  }

  function flatten(el) {
    var text = "", parts = [];
    function walk(node, marks) {
      Array.prototype.forEach.call(node.childNodes, function (n) {
        if (n.nodeType === 3) {
          var v = n.nodeValue || "";
          parts.push({start:text.length,end:text.length+v.length,marks:marks});
          text += v;
        } else if (n.nodeType === 1) {
          if (n.tagName === "BR") text += "\n";
          else walk(n, /^(MARK|STRONG|B|EM|I|U|A|SPAN)$/.test(n.tagName) ? marks.concat([n]) : marks);
        }
      });
    }
    walk(el, []);
    return {text:text,parts:parts};
  }

  function format(el) {
    var syn = el.matches(SYN);
    var st = prose.get(el);
    var sig = el.innerHTML;
    if (st && st.sig === sig && st.out.isConnected) {
      if (st.out.hidden !== el.hidden) st.out.hidden = el.hidden;
      return;
    }
    if (!syn && el.closest("a,button,label,summary,nav,footer,select,form,[role=button]")) return;
    if (el.querySelector("button,input,select,textarea,img,svg,p,div,ul,ol,table,pre")) {
      if (st) restore(el);
      return;
    }
    var f = flatten(el), text = f.text;
    if (!text.trim()) {
      if (st) restore(el);
      return;
    }
    if (!syn && text.trim().length < 100 && !/\n/.test(text.trim())) {
      if (st) restore(el);
      return;
    }
    var rr = ranges(text, syn);
    var out = st ? st.out : document.createElement("div");
    out.className = "ra-prose" + (syn ? " ra-syn" : " ra-general") + (el.matches(".gy-sub,.fb-sub,.ps-sub,.pk-sub,.ap-sub") ? " ra-sub" : "");
    out.textContent = "";
    rr.forEach(function (r) {
      var p = document.createElement("p");
      f.parts.forEach(function (part) {
        var a = Math.max(r[0], part.start), b = Math.min(r[1], part.end);
        if (a >= b) return;
        var node = document.createTextNode(text.slice(a,b));
        for (var i = part.marks.length - 1; i >= 0; i--) {
          var wrap = part.marks[i].cloneNode(false);
          wrap.removeAttribute("id");
          wrap.appendChild(node);
          node = wrap;
        }
        p.appendChild(node);
      });
      out.appendChild(p);
    });
    out.hidden = !!el.hidden;
    // Biarkan simpul asli tetap di tempatnya agar React dapat memperbaruinya.
    el.classList.add("ra-source");
    el.setAttribute("aria-hidden", "true");
    if (!st || out.parentNode !== el.parentNode || el.nextSibling !== out) el.insertAdjacentElement("afterend", out);
    prose.set(el,{sig:sig,out:out});
  }

  function restore(el) {
    var st = prose.get(el);
    if (st) st.out.remove();
    el.classList.remove("ra-source");
    el.removeAttribute("aria-hidden");
    prose.delete(el);
  }

  function normalize(raw) {
    if (typeof raw !== "string" || !raw.trim()) return "";
    try {
      var u = new URL(raw.trim(), location.href);
      if (u.protocol !== "https:" && u.protocol !== "http:") return "";
      if (/(^|\.)jjwxc\.net$/i.test(u.hostname)) {
        var m = u.pathname.match(/\/book2\/(\d+)/i);
        var id = m ? m[1] : u.searchParams.get("novelid");
        if (id && /^\d+$/.test(id)) return "https://m.jjwxc.net/book2/" + id;
      }
      return u.href;
    } catch (e) { return ""; }
  }

  function externalReader(u) {
    if (!u) return false;
    try {
      var x = new URL(u);
      return /^https?:$/.test(x.protocol) && x.hostname !== location.hostname &&
        !/(^|\.)cursor\.com$/i.test(x.hostname) &&
        x.hostname !== "charlesskidd.github.io" && x.hostname !== "benzenbu.github.io";
    } catch(e) { return false; }
  }

  function bookData(card) {
    var k = Object.keys(card).find(function (key) {
      return key.indexOf("__reactFiber$") === 0 || key.indexOf("__reactInternalInstance$") === 0;
    });
    for (var f = k ? card[k] : null, i = 0; f && i < 7; f = f.return, i++) {
      var p = f.memoizedProps;
      if (!p || typeof p !== "object") continue;
      var candidates = [p.b,p.w,p.src,p.h && p.h.b,p.book,p.novel,p.item];
      for (var j = 0; j < candidates.length; j++) {
        var b = candidates[j];
        if (b && typeof b === "object" && (typeof b.t === "string" || typeof b.title === "string")) return b;
      }
    }
    return {};
  }

  function loadLookup() {
    if (loading || lookup) return;
    loading = true;
    fetch(new URL("data/reader-actions.json.gz?v=link20270102",base).href)
      .then(function (r) { if (!r.ok) throw new Error("Indeks tidak tersedia"); return r.arrayBuffer(); })
      .then(function (buf) {
        var bytes = new Uint8Array(buf);
        if (bytes[0] === 31 && bytes[1] === 139) {
          return new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream("gzip"))).text();
        }
        return new TextDecoder().decode(buf);
      })
      .then(function (t) { lookup = JSON.parse(t); validIds = new Set(lookup.valid||[]); schedule(); })
      .catch(function () { lookup = {urls:{},extra:{}}; schedule(); });
  }

  function mapped(urls) {
    if (!lookup) return "";
    for (var i=0;i<urls.length;i++) {
      var u=urls[i];
      var m=u.match(/^https?:\/\/(?:www\.)?52shuku\.net\/(.+)$/i);
      if (m) {
        var key=m[1].replace(/[?#].*$/, "").replace(/\.html$/, "").replace(/_\d+$/, "");
        if (lookup.urls[key]) return lookup.urls[key];
      }
      if (lookup.extra[u]) return lookup.extra[u];
    }
    return "";
  }

  function authorQuery(raw) {
    var s=clean(raw);
    if (!s || /^(tidak tercatat|penulis tidak tercatat|penulis tidak diketahui|anonim|unknown|-|—|–)$/i.test(s)) return "";
    var m=s.match(/[（(]([^()（）]*[\u3400-\u9fff][^()（）]*)[)）]/);
    if (m) return m[1].replace(/\s+/g,"");
    var dup=s.match(/^(.*?)\s*[（(]([^()（）]+)[)）]\s*$/);
    if (dup && dup[1].toLowerCase()===dup[2].toLowerCase()) return dup[1].trim();
    return s;
  }

  var CUSTOM_IDS=new Set(["r12-37-midsummer-murder","jj-jjwxc-abo-futuristik-1","jj-jjwxc-abo-futuristik-14","jj-jjwxc-abo-scifi-5","jj-jjwxc-abo-scifi-14","jj-jjwxc-misteri-infinite-10","jj-jjwxc-modern-kampus-21","jj-jjwxc-kampus-masa-muda-12","jj-jjwxc-misteri-infinite-6","jj-7128720","jj-3275326","jj-4898379","jj-4024346","jj-jjwxc-misteri-infinite-9","jj-jjwxc-horor-misteri-6","jj-5779855","jj-jjwxc-minguo-historis-2","jj-jjwxc-xianxia-mitos-7","jj-jjwxc-horor-misteri-3","jj-4122970","jj-jjwxc-misteri-infinite-8","jj-8804127","jj-jjwxc-misteri-infinite-4","jj-6069829","jj-5810972","jj-jjwxc-minguo-historis-19","jj-2390512","jj-jjwxc-urban-kerja-14","jj-2622004","jj-7982950"]);

  function info(card) {
    var b=bookData(card);
    var box=Array.prototype.find.call(card.querySelectorAll(BOX),function(e){return e.closest(CARDS)===card;}) || null;
    var anchors=Array.prototype.filter.call(card.querySelectorAll("a[href]"),function(a){
      return !a.closest(".ra-actions,.ra-prose") && a.closest(CARDS)===card && externalReader(normalize(a.getAttribute("href")));
    });
    var links=anchors.slice();
    var actionLinks=links.filter(function(a){return box && box.contains(a);});
    if(actionLinks.length) links=actionLinks;

    var dataLinks=[];
    [b.u,b.url].forEach(function(u){u=normalize(u);if(externalReader(u))dataLinks.push(u);});
    if(Array.isArray(b.links)) b.links.forEach(function(l){
      var u=normalize(typeof l==="string"?l:(l&&l.url));
      if(u && /^https?:/i.test(typeof l==="string"?l:(l&&l.url||"")) && externalReader(u))dataLinks.push(u);
    });
    var domLinks=links.map(function(a){return normalize(a.getAttribute("href"));});
    var all=domLinks.concat(dataLinks);
    // Pertahankan tautan baca pertama yang ditampilkan kartu.
    var url=domLinks.find(function(u){return /^https?:\/\/(?:www\.|m\.)?(?:52shuku\.net|jjwxc\.net)\//i.test(u);}) ||
      domLinks[0] || dataLinks[0] || "";

    var ae=card.querySelector(".gy-a b,.fb-a b,.pk-a b,.ps-a b,.xs-author b,.gy-a,.fb-a,.pk-a,.ps-a,.xs-author");
    var author="";
    if(ae) author=clean(ae.textContent).replace(/^Penulis\s*:\s*/i,"");
    if(!author && card.matches(".ap-work")){
      var ap=card.closest(".ap-card");
      var name=ap && ap.querySelector(".ap-name");
      if(name)author=clean(name.textContent);
    }
    if(!author)author=str(b.a)||str(b.author);
    author=authorQuery(author);

    var titleEl=card.querySelector(".gy-t,.fb-t,.pk-t,.ps-t,.xs-title,.ap-wt,.fb-htext > b,h3,h4");
    var title=str(b.t)||str(b.title)||clean(titleEl&&titleEl.textContent);
    var id=str(b.sid)||str(b.id);
    if(!id && card.matches(".xs-card"))id=str(card.getAttribute("data-id"));

    var jjUrl=all.map(function(u){return u.match(/^https?:\/\/m\.jjwxc\.net\/book2\/(\d+)(?:\/\d+)?$/i);}).find(Boolean);
    var jjId=id.match(/^jj[-:](\d+)$/);
    var target="", custom=false;
    if(jjUrl || jjId)target="jj:"+(jjUrl?jjUrl[1]:jjId[1]);
    else if(id || all.length){
      if(!lookup)loadLookup();
      else {
        if(validIds.has(id))target="52:"+encodeURIComponent(id);
        else {
          var alias=(lookup.aliases||{})[id];
          var found=mapped(all);
          if(alias)target=alias;
          else if(found){id=found;target="52:"+encodeURIComponent(id);}
        }
      }
    }

    var synEl=card.querySelector(SYN);
    var synopsis=str(b.y)||str(b.synopsis)||str(b.syn)||str(b.sy);
    if(!synopsis && synEl)synopsis=clean(synEl.textContent);
    if(/^(Sinopsis belum tersedia\.|Memuat sinopsis.*|Sinopsis lengkap sedang dimuat.*)$/i.test(synopsis))synopsis="";
    var twin="";
    var tags=Array.isArray(b.tr)?b.tr:(Array.isArray(b.tropes)?b.tropes:(Array.isArray(b.tg)?b.tg:[]));
    tags=tags.filter(function(t){return typeof t==="string";});
    if(id==="r12-37-midsummer-murder" || CUSTOM_IDS.has(id))custom=true;
    if(target){
      twin=GACHA+"kembaran.html?id="+target;
      if(custom){
        var ct=[tags.join(", "),str(b.g)||str(b.genre),synopsis.slice(0,600)].filter(Boolean).join(". ");
        twin+="&custom="+encodeURIComponent(ct||title);
      }
    } else if(synopsis && (lookup || (!id && !all.length))) {
      twin=GACHA+"kembaran.html?custom="+encodeURIComponent([tags.join(", "),str(b.g)||str(b.genre),synopsis.slice(0,1600)].filter(Boolean).join(". "));
    }
    return {url:url,author:author,title:title,twin:twin,box:box,anchors:anchors,isBook:!!(Object.keys(b).length||synEl||card.matches(".xs-card,.ap-work,.fb-hitem"))};
  }

  function link(label,href,primary) {
    var a=document.createElement("a");
    a.className="ra-btn"+(primary?" ra-primary":"");
    a.href=href;a.target="_blank";a.rel="noopener noreferrer";a.textContent=label;
    return a;
  }

  function fallbackCopy(text) {
    var active=document.activeElement;
    var ta=document.createElement("textarea");
    ta.value=text;ta.setAttribute("readonly","");
    ta.style.cssText="position:fixed;top:0;left:0;width:1px;height:1px;opacity:0;";
    document.body.appendChild(ta);
    var ok=false;
    try{ta.select();ta.setSelectionRange(0,text.length);ok=document.execCommand("copy");}catch(e){}
    ta.remove();
    if(active&&active.focus)try{active.focus({preventScroll:true});}catch(e){}
    return ok;
  }

  function toast(msg) {
    var t=document.getElementById("ra-toast");
    if(!t){t=document.createElement("div");t.id="ra-toast";t.setAttribute("role","status");t.setAttribute("aria-live","polite");document.body.appendChild(t);}
    t.textContent=msg;t.hidden=false;
    clearTimeout(toastTimer);
    toastTimer=setTimeout(function(){t.hidden=true;},2000);
  }

  function copy(url) {
    function done(ok){toast(ok?"Tautan disalin":"Gagal menyalin tautan");}
    if(navigator.clipboard&&navigator.clipboard.writeText&&window.isSecureContext!==false){
      navigator.clipboard.writeText(url).then(function(){done(true);},function(){done(fallbackCopy(url));});
    }else done(fallbackCopy(url));
  }

  function enhance(card) {
    if(card.matches(".ap-card"))return;
    var d=info(card);
    if(!d.isBook)return;
    var sig=JSON.stringify([d.url,d.author,d.title,d.twin]);
    var st=actions.get(card);
    if(!st || !st.out.isConnected) {
      if(!d.url&&!d.author&&!d.twin)return;
      var out=document.createElement("div");
      out.className="ra-actions";
      if(d.title)out.setAttribute("role","group"),out.setAttribute("aria-label","Tautan untuk "+d.title);
      var host=card;
      if(card.matches(".ap-work"))host=card.querySelector(".ap-wb")||card;
      if(card.matches(".fb-hitem"))host=card.querySelector(".fb-htext")||card;
      if(d.box && !card.matches(".xs-card,.fb-hitem") && !d.box.classList.contains("fb-hlinks")){
        host=d.box;
        host.insertBefore(out,host.firstChild);
      }else host.appendChild(out);
      st={out:out,sig:""};
      actions.set(card,st);
    }
    if(st.sig!==sig){
      st.out.textContent="";
      if(d.url){
        st.out.appendChild(link(/jjwxc\.net/i.test(d.url)?"Baca di JJWXC":(/52shuku\.net/i.test(d.url)?"Baca di 52shuku":"Baca"),d.url,true));
        var cp=document.createElement("button");
        cp.type="button";cp.className="ra-btn ra-copy";cp.textContent="Salin Tautan";
        cp.addEventListener("click",function(e){
          e.preventDefault();e.stopPropagation();
          var current=info(card).url||d.url;
          copy(current);
        });
        st.out.appendChild(cp);
      }
      st.sig=sig;
    }
    card.classList.add("ra-card");
    card.querySelectorAll("a[href],button,summary").forEach(function(el){
      if(el.closest(".ra-actions,.ra-prose")||el.closest(CARDS)!==card)return;
      var label=clean(el.textContent), aria=clean(el.getAttribute("aria-label"));
      if(/tutup|^×$|^✕$/i.test(label+" "+aria))return;
      var hide=false;
      if(d.url&&el.tagName==="A"){
        hide=d.anchors.indexOf(el)>=0 ||
          /^(Baca|Buka|Tonton|Nonton|Cari Kembaran|Atlas Penulis|Cek di 52shuku)/i.test(label);
        // Judul yang membuka detail tetap dapat diketuk.
        if(!hide && d.box && d.box.contains(el) && !el.closest(".xs-where"))hide=true;
      }
      if(d.url&&el.tagName!=="A"){
        hide=el.matches(".gy-copy,.cl-copy,.xs-synbtn,[class*=-more-syn]")||
          /salin|simpan|tersimpan|mau dibaca|banding|kembaran|atlas penulis|kocok lagi|cek di 52|sinopsis lengkap|ringkas sinopsis|lihat sinopsis|tampilkan selengkapnya|baca selengkapnya/i.test(label+" "+aria);
      }
      if(hide!==el.classList.contains("ra-old"))el.classList.toggle("ra-old",hide);
      if(hide&&el.tagName!=="A"&&(el.matches(".xs-synbtn,[class*=-more-syn]")||/sinopsis lengkap|ringkas sinopsis|lihat sinopsis|tampilkan selengkapnya/i.test(label))){
        var syn=Array.prototype.find.call(card.querySelectorAll(SYN),function(x){return x.closest(CARDS)===card;});
        var original=syn;
        if(syn&&syn.nextElementSibling&&syn.nextElementSibling.classList.contains("ra-prose"))syn=syn.nextElementSibling;
        [card.querySelector(".gy-t,.fb-t,.pk-t,.ps-t,.xs-title,.ap-wt,.fb-htext > b,h3,h4"),syn].forEach(function(target){
          if(!target)return;
          target._twoExpand=el;
          if(target.dataset.twoExpand)return;
          target.dataset.twoExpand="1";
          target.tabIndex=0;
          target.style.cursor="pointer";
          target.addEventListener("click",function(e){
            if(e.target.closest("a,button"))return;
            e.stopPropagation();
            if(target._twoExpand&&target._twoExpand.isConnected)target._twoExpand.click();
          });
          target.addEventListener("keydown",function(e){
            if(e.key==="Enter"||e.key===" "){e.preventDefault();if(target._twoExpand)target._twoExpand.click();}
          });
        });
        if(syn){
          var expanded=/ringkas|sembunyikan/i.test(label)||el.getAttribute("aria-expanded")==="true"||(original&&!original.hidden&&el.matches(".xs-synbtn"));
          var text=expanded?"":"Ketuk untuk baca lengkap";
          if(syn.getAttribute("data-two-hint")!==text)syn.setAttribute("data-two-hint",text);
        }
      }
    });
    if(d.box)d.box.classList.add("ra-actionbox");
  }

  function scan() {
    timer=null;
    prose.forEach(function(st,el){
      if(!el.isConnected){st.out.remove();prose.delete(el);}
    });
    actions.forEach(function(st,card){
      if(!card.isConnected){st.out.remove();actions.delete(card);}
    });
    document.querySelectorAll(CARDS).forEach(function(card){
      try{enhance(card);}catch(e){console.error(e);}
    });
    document.querySelectorAll("#root p,#root blockquote,#root .fb-why,#root "+SYN.split(",").join(",#root ")+",#xs-panel .xs-syn,.xs-syn").forEach(function(el){
      if(el.closest(".ra-prose,.ra-actions"))return;
      try{format(el);}catch(e){console.error(e);}
    });
    // Deskripsi rak pada beranda berada di dalam tautan; beri spasi tanpa memecah tautannya.
    document.querySelectorAll("#root .gy-ld,#root .gy-hdesc").forEach(function(el){
      if(clean(el.textContent).length>=100)el.classList.add("ra-description");
    });
  }

  function schedule(){if(!timer)timer=setTimeout(scan,80);}

  function start(){
    if(document.querySelector('meta[http-equiv="refresh"]'))return;
    scan();
    var obs=new MutationObserver(function(muts){
      for(var i=0;i<muts.length;i++){
        var m=muts[i];
        if(own(m.target))continue;
        if(m.type==="attributes"){
          if(prose.has(m.target)||m.target.matches&&m.target.matches("a[href]")){schedule();return;}
          continue;
        }
        if(m.type==="childList"){
          var nodes=Array.prototype.slice.call(m.addedNodes).concat(Array.prototype.slice.call(m.removedNodes));
          if(nodes.length&&nodes.every(own))continue;
        }
        schedule();return;
      }
    });
    obs.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:["hidden","href"]});
    document.addEventListener("click",function(e){
      var a=e.target.closest&&e.target.closest(".ra-actions");
      if(a)e.stopPropagation();
    });
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start);
  else start();
})();
