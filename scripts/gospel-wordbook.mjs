import fs from 'node:fs/promises';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {pathToFileURL} from 'node:url';

export const wordKey=word=>createHash('sha256').update(word.normalize('NFC')).digest('hex').slice(0,16);
export function computeWordbook(days){
 const catalog=new Map();
 for(const day of days)for(const p of day.paragraphs)for(const [th0,ko] of p.vocab||[]){
  const th=th0.normalize('NFC');
  const old=catalog.get(th);
  if(old&&old.ko!==ko)throw Error('Conflicting glossary meaning: '+th);
  if(!old)catalog.set(th,{th,ko,count:0,annotations:0});
  catalog.get(th).annotations++;
 }
 const segmenter=new Intl.Segmenter('th',{granularity:'word'});
 for(const p of days.flatMap(d=>[{th:d.title},...d.paragraphs])){
  const text=p.th.normalize('NFC'),boundaries=new Set([...segmenter.segment(text)].map(s=>s.index));boundaries.add(text.length);
  const explicit=new Set((p.vocab||[]).map(v=>v[0].normalize('NFC')));
  for(const v of catalog.values()){
   let count=0,at=-1;
   while((at=text.indexOf(v.th,at+1))>=0)if(boundaries.has(at)&&boundaries.has(at+v.th.length))count++;
   v.count+=Math.max(count,explicit.has(v.th)?1:0);
  }
 }
 return [...catalog.values()].sort((a,b)=>b.count-a.count||b.annotations-a.annotations||a.th.localeCompare(b.th,'th')).map(v=>({...v,hash:wordKey(v.th)}));
}
export async function writeWordbook(folder,days){
 const rows=computeWordbook(days);
 const out=path.join(folder,'wordbook-v1');
 await fs.mkdir(out,{recursive:true});
 const publicRows=[];
 for(const v of rows){
  const name=v.hash+'-kanya.mp3';
  const file=path.join(out,'audio',name);
  if(!(await fs.stat(file).catch(()=>null))?.isFile())throw Error('Female word pronunciation missing: '+v.th);
  publicRows.push({th:v.th,ko:v.ko,audio:'/gospel-meditations/wordbook-v1/audio/'+name});
 }
 await fs.writeFile(path.join(out,'words.json'),JSON.stringify(publicRows));
 console.log('Wordbook: '+rows.length+' female pronunciations, ordered by corpus frequency.');
}
if(process.argv[1]&&import.meta.url===pathToFileURL(path.resolve(process.argv[1])).href){
 const source=await fs.readFile(process.argv[2]||'public/gospel-meditations/index.html','utf8');
 const days=JSON.parse(source.match(/const days\s*=\s*([^\n]*);/u)[1]);console.log(JSON.stringify(computeWordbook(days),null,2));
}
