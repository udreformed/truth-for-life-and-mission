const HUB='https://tflm.pages.dev', OWNER='thaigodpleasing@naver.com';
const TARGETS=Object.freeze({'313':'https://bible-reading-313.pages.dev/api/together/hub',rta:'https://rta-learning-pilot.thaigodpleasing.chatgpt.site/api/owner-hub'});
const VALID_OPERATIONS={rta:{members:['GET'],stats:['GET'],mentor:['GET','POST'],notifications:['GET','POST']},'313':{readings:['GET']}};
const te=new TextEncoder(),td=new TextDecoder(),now=()=>Math.floor(Date.now()/1000);
const b64=b=>btoa(String.fromCharCode(...b)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const bytes=x=>Uint8Array.from(atob(x.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
const random=()=>b64(crypto.getRandomValues(new Uint8Array(32))),hash=async x=>b64(new Uint8Array(await crypto.subtle.digest('SHA-256',te.encode(x))));
const valid=x=>typeof x==='string'&&/^[A-Za-z0-9_-]{43}$/.test(x);
const headers={'Cache-Control':'private, no-store, max-age=0','Pragma':'no-cache','X-Robots-Tag':'noindex,nofollow,noarchive','Referrer-Policy':'no-referrer','X-Content-Type-Options':'nosniff','Content-Type':'application/json; charset=utf-8'};
const j=(v,status=200,extra={})=>new Response(JSON.stringify(v),{status,headers:{...headers,...extra}});
const HUB_COOKIE='__Host-ulm_hub_session';
const browserSession=req=>(req.headers.get('cookie')||'').split(';').map(x=>x.trim()).find(x=>x.startsWith(HUB_COOKIE+'='))?.slice(HUB_COOKIE.length+1)||'';
const sessionCookie=value=>HUB_COOKIE+'='+value+'; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=43200';
export const clearOwnerHubCookie=()=>HUB_COOKIE+'=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0';
const q=(d,s,...p)=>d.prepare(s).bind(...p);
const schema=['CREATE TABLE IF NOT EXISTS unified_admin_pending(state TEXT PRIMARY KEY, owner_email TEXT NOT NULL, site TEXT NOT NULL, session_scope TEXT NOT NULL, verifier TEXT NOT NULL, expires INTEGER NOT NULL)','CREATE TABLE IF NOT EXISTS unified_admin_grants(owner_email TEXT NOT NULL, site TEXT NOT NULL, session_scope TEXT NOT NULL, encrypted_grant TEXT NOT NULL, expires INTEGER NOT NULL, PRIMARY KEY(owner_email,site,session_scope))'];
async function aes(secret){if(!valid(secret))throw Error('missing hub key');const k=bytes(secret);if(k.length!==32)throw Error('hub key');return crypto.subtle.importKey('raw',k,'AES-GCM',false,['encrypt','decrypt'])}
async function enc(key,value,context){const iv=crypto.getRandomValues(new Uint8Array(12));return b64(iv)+'.'+b64(new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:te.encode(context)},key,te.encode(value))))}
async function dec(key,value,context){const [iv,c]=value.split('.');return td.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes(iv),additionalData:te.encode(context)},key,bytes(c)))}
async function body(req){if(!/^application\/json(?:;|$)/i.test(req.headers.get('content-type')||''))return null;const r=req.body?.getReader();if(!r)return null;let s='',n=0;const d=new TextDecoder();try{for(;;){const {done,value}=await r.read();if(done)break;n+=value.length;if(n>30000){await r.cancel();return null}s+=d.decode(value,{stream:true})}return JSON.parse(s+d.decode())}catch{return null}}
// The deployed Pages runtime predates redirect:error support. Manual mode plus explicit rejection never follows redirects.
async function remote(site,route,payload,grant,transport){const url=TARGETS[site]+'/'+route;const response=await transport(url,{method:'POST',headers:{'Content-Type':'application/json',...(grant?{Authorization:'Bearer '+grant}:{})},body:JSON.stringify(payload),redirect:'manual',signal:AbortSignal.timeout(12000),cache:'no-store'});if(response.status>=300&&response.status<400||response.type==='opaqueredirect')throw Error('unexpected source redirect');return response}
const owner=u=>u?.role==='admin'&&u.email?.toLowerCase()===OWNER;
export function ownerHubHandler(authenticate,transport=fetch){
 return async(request,env)=>{
  const url=new URL(request.url);if(url.origin!==HUB)return j({error:'forbidden'},403);
  // Exact same authenticated TFLM owner; no local test header, client flag or email claim.
  let u;try{u=await authenticate(request,env)}catch{return j({error:'unavailable'},503)}if(!owner(u))return j({error:u?'forbidden':'sign_in_required'},u?403:401);
  if(request.method!=='POST'||request.headers.get('origin')!==HUB)return j({error:'same_origin_required'},403);
  const b=await body(request);if(!b||Array.isArray(b)||typeof b!=='object')return j({error:'invalid_request'},400);
  let key;try{key=await aes(env.HUB_STORAGE_KEY)}catch{return j({error:'hub_not_configured'},503)}
  const db=env.DB;
  // A grant is usable only in the same browser AND original authenticated TFLM session.
  if(!valid(u.hubAuthRef))return j({error:'forbidden'},403);
  const browser=browserSession(request);
  if(!valid(browser)){
   if(b.action==='status')return j({sites:{}},200,{'Set-Cookie':sessionCookie(random())});
   return j({error:'connection_required'},401);
  }
  const scope=await hash(u.hubAuthRef+'|'+browser);
  try{
   for(const sql of schema)await q(db,sql).run();await q(db,'DELETE FROM unified_admin_pending WHERE expires<=?',now()).run();await q(db,'DELETE FROM unified_admin_grants WHERE expires<=?',now()).run();
   const operation=b.action;
   if(operation==='status'){
    const {results=[]}=await q(db,'SELECT site,expires FROM unified_admin_grants WHERE owner_email=? AND session_scope=? AND expires>?',OWNER,scope,now()).all();return j({sites:Object.fromEntries(results.map(r=>[r.site,{connected:true,expires:r.expires}]))});
   }
   const site=b.site;if(!Object.hasOwn(TARGETS,site))return j({error:'invalid_site'},400);
   const context=OWNER+'|'+site+'|'+scope;
   if(operation==='connect'){
    const verifier=random(),state=random(),challenge=await hash(verifier);await q(db,'INSERT INTO unified_admin_pending VALUES(?,?,?,?,?,?)',state,OWNER,site,scope,await enc(key,verifier,context+'|'+state),now()+300).run();
    return j({url:TARGETS[site]+'/authorize?state='+state+'&challenge='+challenge});
   }
   if(operation==='exchange'){
    if(!valid(b.state)||!valid(b.code))return j({error:'invalid_code'},400);
    const row=await q(db,'DELETE FROM unified_admin_pending WHERE state=? AND owner_email=? AND site=? AND session_scope=? AND expires>? RETURNING verifier',b.state,OWNER,site,scope,now()).first();if(!row)return j({error:'expired_connection'},403);
    const verifier=await dec(key,row.verifier,context+'|'+b.state),res=await remote(site,'exchange',{state:b.state,code:b.code,verifier},null,transport);
    if(!res.ok)return j({error:'connection_failed'},403);
    const g=await res.json();if(!valid(g.grant)||!Number.isSafeInteger(g.expires)||g.expires<=now()||g.expires>now()+12*3600+15)return j({error:'connection_failed'},503);
    // Revoke previous grant before replacing, best effort; expiry and remote owner recheck remain.
    const previous=await q(db,'SELECT encrypted_grant FROM unified_admin_grants WHERE owner_email=? AND site=? AND session_scope=? AND expires>?',OWNER,site,scope,now()).first();
    if(previous)try{await remote(site,'revoke',{},await dec(key,previous.encrypted_grant,context),transport)}catch{}
    await q(db,'INSERT INTO unified_admin_grants VALUES(?,?,?,?,?) ON CONFLICT(owner_email,site,session_scope) DO UPDATE SET encrypted_grant=excluded.encrypted_grant,expires=excluded.expires',OWNER,site,scope,await enc(key,g.grant,context),g.expires).run();return j({connected:true,expires:g.expires});
   }
   const row=await q(db,'SELECT encrypted_grant,expires FROM unified_admin_grants WHERE owner_email=? AND site=? AND session_scope=? AND expires>?',OWNER,site,scope,now()).first();if(!row)return j({error:'connection_required'},401);
   const grant=await dec(key,row.encrypted_grant,context);
   if(operation==='disconnect'){const res=await remote(site,'revoke',{},grant,transport);if(!res.ok&&res.status!==401)return j({error:'disconnect_failed'},503);await q(db,'DELETE FROM unified_admin_grants WHERE owner_email=? AND site=? AND session_scope=?',OWNER,site,scope).run();return j({ok:true})}
   if(operation!=='rpc'||!Object.hasOwn(VALID_OPERATIONS[site],b.operation)||!VALID_OPERATIONS[site][b.operation].includes(b.method))return j({error:'forbidden'},403);
   const res=await remote(site,'rpc',{operation:b.operation,method:b.method,query:b.query,payload:b.payload},grant,transport);
   if(res.status===401||res.status===403)return j({error:'connection_required'},res.status);
   if(!/^application\/json(?:;|$)/i.test(res.headers.get('content-type')||''))return j({error:'upstream_unavailable'},503);
   if(b.view==='overview'&&site==='313'&&b.operation==='readings'&&b.method==='GET'&&res.ok){
     const data=await res.json();const aggregate=d=>({total:d.total,completed:d.completed,admins:d.admins});
     return j({date:data.date,ko:aggregate(data.ko),th:aggregate(data.th)});
   }
   return new Response(res.body,{status:res.status,headers});
  }catch{return j({error:'hub_unavailable'},503)}
 };
}
