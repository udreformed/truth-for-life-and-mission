import fs from 'node:fs/promises';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {writeWordbook} from './gospel-wordbook.mjs';

export async function splitGospelArchive(root){
 const folder=path.join(root,'gospel-meditations'), file=path.join(folder,'index.html');
 let html=await fs.readFile(file,'utf8');
 const marker=/const days\s*=\s*([^\n]*);/u, found=html.match(marker);
 if(!found)throw Error('Gospel archive has no source days');
 const source=JSON.parse(found[1]);
 if(html.includes('wordbook-v1/words.json'))await writeWordbook(folder,source);
 const version = createHash('sha256').update(found[1]).digest('hex').slice(0,12);
 if(source.length!==366)throw Error('Gospel archive expected 366 dated entries');
 const dataPath=path.join(folder,'by-month-v2');
 await fs.mkdir(dataPath,{recursive:true});
 for(let m=1;m<=12;m++){
  const monthRows=source.filter(x=>x.month===m);
  await fs.writeFile(path.join(dataPath,m+'.json'),JSON.stringify(monthRows.map(({day,paragraphs})=>({day,paragraphs}))));
 }
 const indexOnly=JSON.stringify(source.map(({paragraphs,...other})=>({...other,paragraphs:null}))).replace(/</g,'\\u003c');
 html=html.replace(marker,()=> 'const days='+indexOnly+';');
 const edits=[
  [`function render(i,context=null){
 stop();index=i;const d=days[i];const split=d.canonicalSeparate;`,
  `let monthRequest=0;
const monthLoads=new Map();
function monthData(m){
 if(!monthLoads.has(m)){
  const pending=fetch('by-month-v2/'+m+'.json?v=${version}',{cache:'default',signal:typeof AbortSignal!=='undefined'&&typeof AbortSignal.timeout==='function'?AbortSignal.timeout(12000):undefined})
   .then(r=>{if(!r.ok)throw Error('month');return r.json()})
   .then(rows=>{
    if(!Array.isArray(rows)||rows.length!==days.filter(d=>d.month===m).length)throw Error('month count');
    for(const {day,paragraphs} of rows){
     const pinned=days.find(d=>d.month===m&&d.day===day);
     if(pinned&&Array.isArray(paragraphs))pinned.paragraphs=paragraphs;
    }
   }).catch(error=>{monthLoads.delete(m);throw error;});
  monthLoads.set(m,pending);
 }
 return monthLoads.get(m);
}
async function render(i,context=null){
 if(!days[i])return;
 stop();index=i;const d=days[i],ticket=++monthRequest;
 if(!d.paragraphs){
  topicPanel.hidden=true;main.hidden=false;document.querySelector('.playerbar').hidden=true;allButton.disabled=true;
  main.innerHTML='<p role="status">묵상을 불러오는 중입니다. กรุณารอสักครู่</p>';
  try{await monthData(d.month)}catch{
   if(ticket===monthRequest)main.innerHTML='<p role="status">묵상을 불러오지 못했습니다. ลองเลือกวันที่อีกครั้ง</p>';
   return;
  }
  if(ticket!==monthRequest)return;
 }
 const split=d.canonicalSeparate;`],
  [`history.replaceState(null,'',\`#\${d.month}-\${d.day}\`);window.scrollTo(0,0);`,
   `history.replaceState(null,'',\`#\${d.month}-\${d.day}\`);window.scrollTo(0,0);
 readSharedThai(i,ticket);`],
  [`if(!b)return;stop();activeTopic=b.dataset.topic;`,`if(!b)return;++monthRequest;stop();activeTopic=b.dataset.topic;`],
  [`if(!days[index].paragraphs.every(p=>p.audio))return;`,`if(!days[index].paragraphs?.every(p=>p.audio))return;`],
 ];
 for(const [before,after] of edits){
  if(html.split(before).length!==2)throw Error('Gospel archive integration drift: '+before.slice(0,90));
  html=html.replace(before,()=>after);
 }
 const from=html.indexOf("openHash();\nwindow.addEventListener('hashchange',openHash);\n(async()=>{");
 const to=html.indexOf('\n</script>',from);
 if(from<0||to<0)throw Error('Canonical archive script not found');
 html=html.slice(0,from)+`async function readSharedThai(i,ticket){
 const d=days[i];
 if(!d?.paragraphs||d.canonicalSynced)return;
 const key=String(d.month).padStart(2,'0')+'-'+String(d.day).padStart(2,'0');
 try{
  const response=await fetch('https://revival-project.pages.dev/api/gospel-devotional?lang=th&literal=1&date='+key,
   {credentials:'omit',cache:'no-cache',signal:typeof AbortSignal!=='undefined'&&typeof AbortSignal.timeout==='function'?AbortSignal.timeout(5000):undefined});
  if(!response.ok)return;
  const data=await response.json(),e=data.entry,k=data.literalKo;
  if(data.schema!==1||data.language!=='th'||data.date!==key||typeof e?.title!=='string'||
    ![e.body,e.prayer,k?.body,k?.prayer].every(a=>Array.isArray(a)&&a.length&&a.every(x=>typeof x==='string'&&x.trim()))||
    k.body.length!==e.body.length||k.prayer.length!==e.prayer.length)return;
  const th=[...e.body,...e.prayer],ko=[...k.body,...k.prayer],old=d.paragraphs;
  const normalize=v=>v.normalize('NFC').replace(/[\\s\\u200b]+/g,'');
  const changed=d.title!==e.title||(d.prayerStart??4)!==e.body.length||th.length!==old.length||th.some((t,j)=>t!==old[j]?.th||ko[j]!==old[j]?.ko);
  d.canonicalSynced=true;
  if(!changed)return;
  d.title=e.title;d.prayerStart=e.body.length;
  d.paragraphs=th.map((t,j)=>{
   const p=old[j],same=th.length===old.length&&p&&normalize(p.th)===normalize(t);
   return {id:p?.id||'shared-'+key+'-'+j,th:t,ko:ko[j],audio:same?p.audio:'',vocab:same?p.vocab:[]};
  });
  if(i===index&&ticket===monthRequest&&!main.hidden){
   const offset=scrollY;render(i,activeTopic);window.scrollTo(0,offset);
  }
 }catch{/* Keep the last verified Thai–literal pair. */}
}
openHash();
window.addEventListener('hashchange',openHash);`+html.slice(to);
 const assets=new Map();
 const ext={'font/ttf':'ttf','font/woff':'woff','font/woff2':'woff2','image/png':'png','image/webp':'webp','image/jpeg':'jpg'};
 html=html.replace(/data:(font\/(?:ttf|woff2?)|image\/(?:png|webp|jpeg));base64,([a-z0-9+/=]+)/gi,(_full,mime,data)=>{
  const bytes=Buffer.from(data,'base64');
  const name=createHash('sha256').update(bytes).digest('hex').slice(0,24)+'.'+ext[mime.toLowerCase()];
  assets.set(name,bytes);
  return '/gospel-meditations/static-v1/'+name;
 });
 if(assets.size){
  const staticPath=path.join(folder,'static-v1');
  await fs.mkdir(staticPath,{recursive:true});
  await Promise.all([...assets].map(([name,bytes])=>fs.writeFile(path.join(staticPath,name),bytes)));
 }
 if(html.length>250000)throw Error('Gospel archive HTML still too large: '+html.length);
 await fs.writeFile(file,html);
 console.log('Gospel archive split into 12 exact monthly data files.');
}
if(process.argv[2])await splitGospelArchive(process.argv[2]);
