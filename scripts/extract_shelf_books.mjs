
import fs from 'fs';
function grab(s, name){
  const re=new RegExp('(?:const|var|let)\\s+'+name+'\\s*(?::[^=]*)?= ');
  const m=re.exec(s); if(!m) return null;
  let i=m.index+m[0].length; const open=s[i]; if(open!=='['&&open!=='{') return null;
  const close=open==='['?']':'}';
  let depth=0, inStr=false, esc=false, q='';
  for(let j=i;j<s.length;j++){
    const c=s[j];
    if(inStr){ if(esc) esc=false; else if(c==='\\') esc=true; else if(c===q) inStr=false; continue; }
    if(c==='"'||c==="'"||c.charCodeAt(0)===96){inStr=true; q=c; continue;}
    if(c===open) depth++; else if(c===close){depth--; if(depth===0){ try { return (0,eval)("("+s.slice(i,j+1)+")"); } catch(e){ return {err:String(e)}; } }}
  }
  return null;
}
const dir='/workspace/baihe-arsip-site/pages';
const out={};
for(const f of fs.readdirSync(dir).filter(x=>x.endsWith('.js')).sort()){
  const s=fs.readFileSync(dir+'/'+f,'utf8');
  const books=grab(s,'BOOKS');
  const rec={};
  if(Array.isArray(books)){ rec.books=books; rec.links=grab(s,'READ_LINKS'); rec.idtitle=grab(s,'ID_TITLE'); }
  if(f.startsWith('1345b7ad')) rec.sections=grab(s,'SECTIONS');
  out[f]=rec;
}
fs.writeFileSync('/tmp/baihe_shelf_books.json', JSON.stringify(out));
console.log('ok', Object.keys(out).length);
