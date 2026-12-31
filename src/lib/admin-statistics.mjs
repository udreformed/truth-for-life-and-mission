// Read only the existing historical analytics rollups; never raw visit IDs,
// raw referrers, visitor records, IPs, provider identities, passwords or secrets.
const OWNER='thaigodpleasing@naver.com',ORIGIN='https://tflm.pages.dev';
const day=d=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Bangkok',year:'numeric',month:'2-digit',day:'2-digit'}).format(d);
const validMonth=m=>typeof m==='string'&&/^20\d{2}-(0[1-9]|1[0-2])$/.test(m),validYear=y=>typeof y==='string'&&/^20\d{2}$/.test(y);
export function statisticsPeriod(url,at=new Date()){
 const today=day(at),p=url.searchParams.get('period'),period=p==='year'||p==='all'?p:'month';const m=url.searchParams.get('month'),y=url.searchParams.get('year'),month=validMonth(m)?m:today.slice(0,7),year=validYear(y)?y:today.slice(0,4);
 const cutoff=period==='all'?'0000-01-01':period==='year'?year+'-01-01':month+'-01';const end=period==='all'?'9999-12-31':period==='year'?String(Number(year)+1)+'-01-01':new Date(Date.UTC(Number(month.slice(0,4)),Number(month.slice(5,7)),1)).toISOString().slice(0,10);
 const group=period==='all'?'substr(day,1,4)':period==='year'?'substr(day,1,7)':'day';return {period,month,year,today,cutoff,end,group,complete:period!=='all'&&end<=today,timeZone:'Asia/Bangkok'};
}
const rows=(results,index)=>Array.isArray(results[index]?.results)?results[index].results:[];
const num=v=>Number.isFinite(Number(v))?Math.max(0,Number(v)):0;
export async function statisticsSummary(db,url,at=new Date()){
 if(!db)throw Error('analytics_binding_unavailable');const p=statisticsPeriod(url,at),bind=(sql)=>db.prepare(sql).bind(p.cutoff,p.end);
 // Original 9 aggregate queries plus observed date coverage from the two rollups.
 const results=await db.batch([
  bind('SELECT COALESCE(SUM(count),0) AS visits,COALESCE(SUM(is_returning*count),0) AS repeat_visits FROM analytics_visit_daily WHERE day>=? AND day<?'),
  bind('SELECT kind,SUM(count) AS count FROM analytics_event_daily WHERE day>=? AND day<? GROUP BY kind ORDER BY count DESC'),
  bind(`SELECT ${p.group} AS day,SUM(count) AS count FROM analytics_visit_daily WHERE day>=? AND day<? GROUP BY ${p.group} ORDER BY 1 DESC`),
  bind("SELECT substr(path,2,2) AS language,SUM(count) AS count FROM analytics_event_daily WHERE day>=? AND day<? AND kind='page' GROUP BY language ORDER BY count DESC"),
  bind('SELECT source,SUM(count) AS count FROM analytics_visit_daily WHERE day>=? AND day<? GROUP BY source ORDER BY count DESC'),
  bind("SELECT path,SUM(count) AS count FROM analytics_event_daily WHERE day>=? AND day<? AND kind='page' GROUP BY path ORDER BY count DESC LIMIT 15"),
  bind("SELECT kind,target,path,SUM(count) AS count FROM analytics_event_daily WHERE day>=? AND day<? AND kind NOT IN ('page','error') GROUP BY kind,target,path ORDER BY count DESC LIMIT 20"),
  db.prepare("SELECT key,value FROM analytics_meta WHERE key IN ('total','started')"),
  bind("SELECT path,SUM(count) AS count FROM analytics_event_daily WHERE day>=? AND day<? AND kind='error' GROUP BY path ORDER BY count DESC LIMIT 10"),
  bind('SELECT COUNT(DISTINCT day) AS days,MIN(day) AS first_day,MAX(day) AS last_day FROM analytics_visit_daily WHERE day>=? AND day<?'),
  bind('SELECT COUNT(DISTINCT day) AS days,MIN(day) AS first_day,MAX(day) AS last_day FROM analytics_event_daily WHERE day>=? AND day<?')
 ]);
 if(!Array.isArray(results)||results.length!==11||results.some(x=>x?.success===false))throw Error('analytics_query_unavailable');
 const coverage=(index)=>{const r=rows(results,index)[0]||{};return {observedDays:num(r.days),firstDay:typeof r.first_day==='string'?r.first_day:null,lastDay:typeof r.last_day==='string'?r.last_day:null}};
 const visitors=coverage(9),events=coverage(10),observed=visitors.observedDays>0||events.observedDays>0,values=rows(results,0)[0]||{},kinds=rows(results,1);const count=k=>events.observedDays?num(kinds.find(r=>r.kind===k)?.count):null;const meta=k=>rows(results,7).find(r=>r.key===k)?.value??null;
 return {period:p.period,month:p.month,year:p.year,today:p.today,cutoff:p.cutoff,endExclusive:p.end,timeZone:p.timeZone,periodComplete:p.complete,coverage:{visitors,events,collectionVerified:false,statement:'Rows observed in historical rollups only; days without rows are not independently verified as zero activity. Current collection continuity is not verified.'},metrics:{visits:visitors.observedDays?num(values.visits):null,repeatVisits:visitors.observedDays?num(values.repeat_visits):null,pages:count('page'),downloads:count('download'),shares:count('share'),video:count('video'),externalVideo:count('external-video'),errors:count('error')},lifetimeCounter:meta('total'),collectionStarted:meta('started'),tables:{days:rows(results,2),languages:rows(results,3),sources:rows(results,4),popular:rows(results,5),actions:rows(results,6),errors:rows(results,8)}};
}
export function statisticsHandler(authenticate,deviceMarker){return async(request,env)=>{
 const headers={'Cache-Control':'private, no-store, max-age=0','Pragma':'no-cache','X-Robots-Tag':'noindex,nofollow,noarchive','Referrer-Policy':'no-referrer','X-Content-Type-Options':'nosniff','Content-Type':'application/json; charset=utf-8'};const j=(v,status=200)=>new Response(JSON.stringify(v),{status,headers});
 const url=new URL(request.url);if(request.method!=='GET'||url.origin!==ORIGIN)return j({error:'forbidden'},403);
 try{const u=await authenticate(request,env);if(!u)return j({error:'sign_in_required'},401);if(u.role!=='admin'||u.email?.toLowerCase()!==OWNER||typeof u[deviceMarker]!=='string'||!u[deviceMarker])return j({error:'registered_owner_browser_required'},403);if(!env.ANALYTICS_DB)return j({error:'analytics_binding_unavailable'},503);const summary=await statisticsSummary(env.ANALYTICS_DB,url);if(url.searchParams.get("view")==="overview")return j({metrics:summary.metrics,coverage:summary.coverage,period:summary.period,month:summary.month,recentDays:summary.tables.days.slice(0,7).reverse()});return j(summary);}catch{return j({error:'analytics_query_unavailable'},503)}
}}
