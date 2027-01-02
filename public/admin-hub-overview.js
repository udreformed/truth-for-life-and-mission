const label={statistics:'TFLM · 복음 자료',rta:'RTA · 신학 아카데미','313':'313 · 성경통독'};
let version=0;
const el=(tag,text,cls)=>{const e=document.createElement(tag);if(text!=null)e.textContent=String(text);if(cls)e.className=cls;return e};
const number=n=>Number.isSafeInteger(n)&&n>=0?new Intl.NumberFormat('ko-KR').format(n):'미확인';
const card=(hub,site)=>hub.querySelector('[data-hub-overview="'+site+'"]');
const icon={statistics:'/favicon-32x32-20260815.png',rta:'/admin-return-icons/rta.png','313':'/admin-return-icons/313.png'};
const returnSite={statistics:'tflm',rta:'rta','313':'313'};
const getReturn=site=>document.querySelector('a[data-return-site="'+returnSite[site]+'"]');
const heading=(root,site,open)=>{const row=el('div',null,'hub-overview-heading'),title=el('h4',null,'hub-overview-title'),img=el('img');img.src=icon[site];img.alt='';img.width=24;img.height=24;title.append(img,el('span',label[site]));row.append(title);const link=getReturn(site);if(link){link.textContent='돌아가기';row.append(link)}const hit=el('button',null,'hub-card-hit');hit.type='button';hit.dataset.hubCardSite=site;hit.setAttribute('aria-label',label[site]+' 상세 정보');hit.setAttribute('aria-controls','hub-detail-'+site);const expanded=root.closest('#owner-hub').dataset.detail===site;hit.setAttribute('aria-expanded',String(expanded));root.dataset.overviewSelected=String(expanded);hit.onclick=()=>open(site,true);root.replaceChildren(row,hit);};
const detail=(root,text,open,site)=>{const b=el('button',text,'button secondary');b.type='button';b.onclick=()=>open(site);root.append(b)};
const metrics=(root,items)=>{const grid=el('div',null,'hub-metrics');for(const [title,value] of items){const d=el('div');d.append(el('span',title),el('strong',number(value)));grid.append(d)}root.append(grid)};
const note=(root,text)=>root.append(el('p',text,'hub-note'));
export function clearOverview(hub){version++;const returns=document.getElementById('admin-return');if(returns){for(const site of ['statistics','313','rta']){const link=getReturn(site);if(link){link.textContent=link.getAttribute('aria-label');returns.append(link)}}returns.hidden=false}for(const site in label)card(hub,site)?.replaceChildren()}
export async function mountOverview(hub,api,connected,open){
 const n=++version,still=()=>n===version&&!hub.hidden;
 const redraw=(site)=>{const root=card(hub,site);heading(root,site,open);return root};
 for(const site in label)note(redraw(site),'집계 확인 중…');
 const returns=document.getElementById('admin-return');if(returns)returns.hidden=true;
 const rpc=(site,operation,query)=>api({action:'rpc',site,operation,method:'GET',query,view:'overview'});
 const render=async site=>{
  if(site!=='statistics'&&!connected[site]){const root=redraw(site);note(root,'기존 관리자 연결 필요 · 집계 미확인');detail(root,'관리자 연결',open,site);return}
  try{
   if(site==='statistics'){
    const url='/api/admin/statistics?period=month&view=overview',proof=await window.ulmOwnerDeviceHeaders?.(url,'GET')||{};
    const res=await fetch(url,{credentials:'same-origin',cache:'no-store',headers:proof}),d=await res.json();if(!res.ok)throw Error('unavailable');if(!still())return;
    const root=redraw(site);metrics(root,[['이번 달 방문(기록분)',d.metrics.visits],['이번 달 페이지 열람',d.metrics.pages],['이번 달 PDF 이용',d.metrics.downloads]]);
    const v=d.coverage.visitors;note(root,v.observedDays?'방문 기록 '+v.observedDays+'일 관측 · 연속 수집 미검증':'방문 기록 범위 미확인 · 0으로 추정하지 않음');
    const observed=Array.isArray(d.recentDays)?d.recentDays.filter(x=>/^\d{4}-\d{2}-\d{2}$/.test(x.day)&&Number.isSafeInteger(x.count)&&x.count>=0):[];if(observed.length)note(root,'최근 관측일 방문: '+observed.map(x=>x.day.slice(5)+' '+number(x.count)).join(' · '));
   }else if(site==='rta'){
    const d=await rpc(site,'stats',{days:'7'});if(!still())return;
    const root=redraw(site);const recent=Array.isArray(d.daily)&&d.daily.every(x=>Number.isSafeInteger(x.signups)&&x.signups>=0)?d.daily.reduce((sum,x)=>sum+x.signups,0):null;
    metrics(root,[['전체 회원',d.progress.total],['최근 7일 신규 가입',recent],['수락 과정 수강 중',d.progress.studying],['수락 과정 완료 회원',d.progress.finished],['멘토 과정 수락 대기',d.matching.pending]]);
    note(root,'입문·맛보기 개인 브라우저 진도 제외');
   }else{
    const d=await rpc(site,'readings',{date:'',ko_page:'1',th_page:'1'});if(!still())return;
    const root=redraw(site);metrics(root,[['한국어판 본인 모임 가입',d.ko.total],['한국어판 공개 완료',d.ko.completed],['태국어판 가입',d.th.total],['태국어판 공개 완료',d.th.completed]]);
    note(root,'조회일 '+d.date+' · 중복 가입자는 합산하지 않음');
   }
  }catch(err){if(!still())return;const root=redraw(site);note(root,err?.status===401||err?.status===403?'관리자 연결 재확인 필요 · 집계 미확인':'집계 연결 실패 · 수치 미확인');if(site!=='statistics')detail(root,'다시 연결 / 상세',open,site)}
 };
 await Promise.all(Object.keys(label).map(render));
}
