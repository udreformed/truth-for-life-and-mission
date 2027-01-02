// Passwordless single-profile owner trust. Existing 313 Kakao owner must approve
// initial/recovery registration; source grant is server-only and revalidated on
// every owner request. The browser proves possession of a non-extractable P-256
// private CryptoKey in its profile, in addition to signed HttpOnly cookies.
// This is browser-profile binding, not an assertion of immutable Mac hardware.
const HUB='https://tflm.pages.dev',SOURCE='https://bible-reading-313.pages.dev/api/together/owner-device',AUD='tflm-owner-device-v1',AUD2='tflm-owner-device-v2',OWNER='thaigodpleasing@naver.com';
const DEVICE='__Host-ulm_owner_device',ACTIVE='__Host-ulm_owner_active',SETUP='__Host-ulm_owner_setup',DEVICE_TTL=30*86400,ACTIVE_TTL=3600,SETUP_TTL=300;
const te=new TextEncoder(),td=new TextDecoder(),now=()=>Math.floor(Date.now()/1000),q=(d,s,...v)=>d.prepare(s).bind(...v);
const b64=b=>btoa(String.fromCharCode(...b)).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'');
const bytes=s=>Uint8Array.from(atob(s.replaceAll('-','+').replaceAll('_','/')),c=>c.charCodeAt(0));
const random=()=>b64(crypto.getRandomValues(new Uint8Array(32))),hash=async s=>b64(new Uint8Array(await crypto.subtle.digest('SHA-256',te.encode(s))));
const valid43=s=>typeof s==='string'&&/^[A-Za-z0-9_-]{43}$/.test(s),validSubject=s=>typeof s==='string'&&/^[a-f0-9]{64}$/.test(s),validMode=s=>s==='enroll'||s==='recover';
const headers={'Content-Type':'application/json; charset=utf-8','Cache-Control':'private, no-store, max-age=0','Pragma':'no-cache','X-Robots-Tag':'noindex,nofollow,noarchive','Referrer-Policy':'no-referrer','X-Content-Type-Options':'nosniff','X-Frame-Options':'DENY'};
const response=(v,status=200,cookies=[])=>{const h=new Headers(headers);for(const c of cookies)h.append('Set-Cookie',c);return new Response(JSON.stringify(v),{status,headers:h})};
const cookie=(name,value,age)=>name+'='+value+'; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age='+Math.max(0,Math.floor(age));
const readCookie=(req,name)=>(req.headers.get('cookie')||'').split(';').map(x=>x.trim()).find(x=>x.startsWith(name+'='))?.slice(name.length+1)||'';
export const clearOwnerDeviceCookies=()=>[cookie(DEVICE,'',0),cookie(ACTIVE,'',0),cookie(SETUP,'',0)];
export const ownerDeviceVerified=Symbol('server-verified-313-device');
const schema=[
 'CREATE TABLE IF NOT EXISTS ulm_owner_device_anchor(slot INTEGER PRIMARY KEY CHECK(slot=1),subject TEXT NOT NULL,created INTEGER NOT NULL)',
 'CREATE TABLE IF NOT EXISTS ulm_owner_device_trust(slot INTEGER PRIMARY KEY CHECK(slot=1),subject TEXT NOT NULL,device_hash TEXT NOT NULL UNIQUE,public_jwk TEXT NOT NULL,encrypted_grant TEXT NOT NULL,expires INTEGER NOT NULL,challenge_hash TEXT,challenge_expires INTEGER)',
 'CREATE TABLE IF NOT EXISTS ulm_owner_device_request_nonce(device_hash TEXT NOT NULL,nonce_hash TEXT NOT NULL,expires INTEGER NOT NULL,PRIMARY KEY(device_hash,nonce_hash))'];
async function keys(env){if(!valid43(env.HUB_STORAGE_KEY))throw Error('key');const base=await crypto.subtle.importKey('raw',bytes(env.HUB_STORAGE_KEY),'HKDF',false,['deriveKey']);const info=x=>({name:'HKDF',hash:'SHA-256',salt:te.encode('ulm-owner-device-v1'),info:te.encode(x)});return {setup:await crypto.subtle.deriveKey(info('setup-aead'),base,{name:'AES-GCM',length:256},false,['encrypt','decrypt']),grant:await crypto.subtle.deriveKey(info('grant-aead'),base,{name:'AES-GCM',length:256},false,['encrypt','decrypt']),mac:await crypto.subtle.deriveKey(info('browser-cookie-signature'),base,{name:'HMAC',hash:'SHA-256',length:256},false,['sign','verify'])}}
async function seal(k,x,context){const iv=crypto.getRandomValues(new Uint8Array(12));const c=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:te.encode(context)},k,te.encode(JSON.stringify(x)));return b64(iv)+'.'+b64(new Uint8Array(c))}
async function unseal(k,x,context){if(typeof x!=='string'||x.length>4096||!/^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/.test(x))throw Error('sealed');const [iv,c]=x.split('.');return JSON.parse(td.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes(iv),additionalData:te.encode(context)},k,bytes(c))))}
async function signed(k,x,kind){const payload=b64(te.encode(JSON.stringify(x)));const mac=await crypto.subtle.sign('HMAC',k,te.encode(kind+'|'+payload));return payload+'.'+b64(new Uint8Array(mac))}
async function unsigned(k,x,kind){if(typeof x!=='string'||x.length>1024||!/^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/.test(x))return null;try{const [p,m]=x.split('.');if(!await crypto.subtle.verify('HMAC',k,bytes(m),te.encode(kind+'|'+p)))return null;const d=JSON.parse(td.decode(bytes(p)));return Number.isSafeInteger(d.exp)&&d.exp>now()?d:null}catch{return null}}
function pubKey(j){if(!j||typeof j!=='object'||j.kty!=='EC'||j.crv!=='P-256'||!valid43(j.x)||!valid43(j.y)||Object.hasOwn(j,'d'))return null;return {kty:'EC',crv:'P-256',x:j.x,y:j.y,ext:true,key_ops:['verify']}}
async function importPub(j){const p=pubKey(j);if(!p)throw Error('public key');return crypto.subtle.importKey('jwk',p,{name:'ECDSA',namedCurve:'P-256'},false,['verify'])}
async function proof(j,sig,msg){if(typeof sig!=='string'||!/^[A-Za-z0-9_-]{86}$/.test(sig))return false;try{return await crypto.subtle.verify({name:'ECDSA',hash:'SHA-256'},await importPub(j),bytes(sig),te.encode(msg))}catch{return false}}
async function body(req){if(!/^application\/json(?:;|$)/i.test(req.headers.get('content-type')||''))return null;const r=req.body?.getReader();if(!r)return null;let s='',n=0;const d=new TextDecoder();try{for(;;){const x=await r.read();if(x.done)break;n+=x.value.length;if(n>8192){await r.cancel();return null}s+=d.decode(x.value,{stream:true})}const v=JSON.parse(s+d.decode());return v&&typeof v==='object'&&!Array.isArray(v)?v:null}catch{return null}}
const isOwner=u=>u?.role==='admin'&&u.email?.toLowerCase()===OWNER;
// The deployed Pages runtime predates redirect:error support. Manual mode plus explicit rejection never follows redirects.
async function remote(transport,route,b,grant,aud=AUD){const response=await transport(SOURCE+'/'+route,{method:'POST',headers:{'Content-Type':'application/json',...(grant?{Authorization:'Bearer '+grant}:{})},body:JSON.stringify({...b,aud}),redirect:'manual',signal:AbortSignal.timeout(12000),cache:'no-store'});if(response.status>=300&&response.status<400||response.type==='opaqueredirect')throw Error('unexpected source redirect');return response}
async function lookup(env,id){if(!valid43(id))return null;const scope=await hash(id);const row=await q(env.DB,`SELECT t.* FROM ulm_owner_device_trust t JOIN ulm_owner_device_anchor a ON a.slot=t.slot AND a.subject=t.subject WHERE t.slot=1 AND t.device_hash=? AND (t.expires=0 OR t.expires>?)`,scope,now()).first();return row?{row,scope,id}:null}
async function rowFor(req,env,k){const d=await unsigned(k.mac,readCookie(req,DEVICE),'device');return d?lookup(env,d.id):null}
const durable=row=>Number(row.expires)===0;
const sourceAudience=row=>durable(row)?AUD2:AUD;
async function grantFor(k,row){const g=await unseal(k.grant,row.encrypted_grant,row.subject+'|'+row.device_hash);if(!g||!valid43(g.grant))throw Error('grant');return g.grant}
async function remoteActive(k,row,transport){const g=await grantFor(k,row),r=await remote(transport,'validate',{},g,sourceAudience(row));if(!r.ok)return false;const v=await r.json();return v.aud===sourceAudience(row)&&v.subject===row.subject&&(durable(row)?v.expires===null:Number.isSafeInteger(v.expires)&&v.expires===Number(row.expires)&&v.expires>now())}
async function bestRevoke(k,row,transport){try{await remote(transport,'revoke',{},await grantFor(k,row),sourceAudience(row))}catch{}}
async function revokeRegistered(env,k,d,transport){const r=await q(env.DB,'DELETE FROM ulm_owner_device_trust WHERE slot=1 AND device_hash=?',d.scope).run();if(r.meta?.changes===1)await bestRevoke(k,d.row,transport)}
async function revokeNew(transport,grant,aud=AUD){try{await remote(transport,'revoke',{},grant,aud)}catch{}}
async function activeCookie(k,scope,expires){const exp=expires===0?now()+ACTIVE_TTL:Math.min(expires,now()+ACTIVE_TTL);return cookie(ACTIVE,await signed(k.mac,{scope,exp},'active'),exp-now())}
async function deviceCookie(k,id,expires){const exp=expires===0?now()+DEVICE_TTL:Math.min(expires,now()+DEVICE_TTL);return cookie(DEVICE,await signed(k.mac,{id,exp},'device'),exp-now())}
// Every privileged API call also proves the registered non-extractable browser
// key. Even a copied active+device cookie cannot be used in another profile.
// Method, exact canonical path/query, time and a single-use nonce are signed.
const checkedRequests=new WeakMap();
const privilegedPath=path=>/^\/api\/admin(?:\/|$|-hub(?:\/|$))/.test(path);
async function requestProof(req,env,row){
 const url=new URL(req.url);if(!privilegedPath(url.pathname))return true;
 const t=req.headers.get('x-ulm-device-time'),nonce=req.headers.get('x-ulm-device-nonce'),sig=req.headers.get('x-ulm-device-proof');
 if(!t||!/^\d{10}$/.test(t)||Math.abs(now()-Number(t))>60||!valid43(nonce))return false;
 const message='ulm-owner-request-v1|'+req.method.toUpperCase()+'|'+url.pathname+url.search+'|'+t+'|'+nonce;
 if(!await proof(JSON.parse(row.public_jwk),sig,message))return false;
 await q(env.DB,'DELETE FROM ulm_owner_device_request_nonce WHERE expires<=?',now()).run();
 const n=await q(env.DB,'INSERT OR IGNORE INTO ulm_owner_device_request_nonce VALUES(?,?,?)',row.device_hash,await hash(nonce),now()+120).run();return n.meta?.changes===1;
}
// Authentication remains exact owner and active role; the non-enumerable marker
// is consumed only by the unified hub. No trusted-device details enter JSON.
export async function authenticateOwnerDevice(req,env,findActiveUser,transport=fetch){
 if(new URL(req.url).origin!==HUB||!readCookie(req,DEVICE)||!readCookie(req,ACTIVE))return null;
 const cached=checkedRequests.get(req);if(cached)return cached;
 try{const k=await keys(env),d=await rowFor(req,env,k);if(!d)return null;const a=await unsigned(k.mac,readCookie(req,ACTIVE),'active');if(!a||a.scope!==d.scope||!await requestProof(req,env,d.row))return null;if(!await remoteActive(k,d.row,transport))return null;const u=await findActiveUser(env.DB,OWNER);if(!isOwner(u)){if(durable(d.row))await revokeRegistered(env,k,d,transport);return null;}const verified=Object.defineProperty({...u},ownerDeviceVerified,{value:d.scope,enumerable:false});checkedRequests.set(req,verified);return verified}catch{return null}
}
export async function revokeOwnerDeviceFromRequest(req,env,transport=fetch){
 if(new URL(req.url).origin!==HUB||!readCookie(req,DEVICE))return;
 try{const k=await keys(env),d=await rowFor(req,env,k);if(!d)return;if(durable(d.row)&&(req.headers.get('origin')!==HUB||!await requestProof(req,env,d.row)))return;await revokeRegistered(env,k,d,transport)}catch{}
}
export function ownerDeviceHandler(findActiveUser,transport=fetch){return async(req,env)=>{
 if(new URL(req.url).origin!==HUB||req.method!=='POST'||req.headers.get('origin')!==HUB)return response({error:'forbidden'},403);
 const b=await body(req);if(!b)return response({error:'invalid_request'},400);
 let k;try{k=await keys(env)}catch{return response({error:'unavailable'},503)}const db=env.DB;
 // Anonymous start is stateless: no central DB rows or source calls until a
 // real, separately approved owner source code is exchanged.
 if(b.action==='start'){
  if(!validMode(b.mode)||b.mode==='recover'&&b.confirmRecovery!==true)return response({error:'invalid_request'},400);
  try{const jwk=pubKey(b.publicKey);await importPub(jwk);const state=random(),verifier=random(),exp=now()+SETUP_TTL;const v2=b.version===2;const sealed=await seal(k.setup,{state,verifier,mode:b.mode,jwk,exp,v2},'setup');return response({url:SOURCE+'/authorize?state='+state+'&challenge='+await hash(verifier)+'&mode='+b.mode+(v2?'&version=2':'')},200,[cookie(SETUP,sealed,SETUP_TTL)])}catch{return response({error:'invalid_device_key'},400)}
 }
 if(b.action==='exchange'){
  if(!valid43(b.state)||!valid43(b.code))return response({error:'invalid_request'},400);
  let setup;try{setup=await unseal(k.setup,readCookie(req,SETUP),'setup')}catch{return response({error:'same_browser_required'},403)}
  if(!setup||setup.state!==b.state||setup.exp<=now()||!validMode(setup.mode)||!await proof(setup.jwk,b.signature,'ulm-owner-enroll-v1|'+b.state+'|'+b.code+'|'+setup.mode))return response({error:'same_browser_required'},403);
  const aud=setup.v2?AUD2:AUD;let grant;let stage='source';try{
   // The registry diagnostic is only disclosed after the genuine source has
   // redeemed its single-use owner code and checked its active Kakao owner.
   const r=await remote(transport,'exchange',{state:b.state,code:b.code,verifier:setup.verifier,mode:setup.mode},null,aud);if(!r.ok)return response({error:r.status>=500?'source_registration_unavailable':'owner_verification_failed'},r.status>=500?503:403);const x=await r.json();
   if(x.aud!==aud||x.mode!==setup.mode||!validSubject(x.subject)||!valid43(x.grant)||(setup.v2?x.expires!==null:!Number.isSafeInteger(x.expires)||x.expires<=now()||x.expires>now()+DEVICE_TTL+15))return response({error:'invalid_source_proof'},403);grant=x.grant;const expiry=setup.v2?0:x.expires;
   stage='owner';const u=await findActiveUser(db,OWNER);if(!isOwner(u)){await revokeNew(transport,grant,aud);return response({error:'owner_inactive'},403)}
   stage='registry';for(const sql of schema)await q(db,sql).run();
   const anchor=await q(db,'SELECT subject FROM ulm_owner_device_anchor WHERE slot=1').first();
   if(anchor&&anchor.subject!==x.subject){await revokeNew(transport,grant,aud);return response({error:'owner_anchor_mismatch'},403)}
   const prior=await q(db,'SELECT * FROM ulm_owner_device_trust WHERE slot=1').first();
   if(prior&&(!anchor||prior.subject!==x.subject)){await revokeNew(transport,grant,aud);return response({error:'owner_anchor_mismatch'},403)}
   // Normal enrollment must NEVER replace an existing/previously enrolled
   // device, including after expiry or logout. Explicit source-approved recovery
   // is required after the anchor has ever been established.
   if(anchor&&setup.mode!=='recover'){await revokeNew(transport,grant,aud);return response({error:'device_already_registered'},409)}
   if(!anchor&&setup.mode==='recover'){await revokeNew(transport,grant,aud);return response({error:'initial_enrollment_required'},409)}
   if(!anchor){const a=await q(db,'INSERT OR IGNORE INTO ulm_owner_device_anchor VALUES(1,?,?)',x.subject,now()).run();if(a.meta?.changes!==1){await revokeNew(transport,grant,aud);return response({error:'device_already_registered'},409)}}
   const raw=random(),scope=await hash(raw),encrypted=await seal(k.grant,{grant},x.subject+'|'+scope),key=JSON.stringify(setup.jwk);let result;
   if(prior){result=await q(db,'UPDATE ulm_owner_device_trust SET subject=?,device_hash=?,public_jwk=?,encrypted_grant=?,expires=?,challenge_hash=NULL,challenge_expires=NULL WHERE slot=1 AND subject=? AND device_hash=?',x.subject,scope,key,encrypted,expiry,x.subject,prior.device_hash).run()}
   else{result=await q(db,'INSERT OR IGNORE INTO ulm_owner_device_trust(slot,subject,device_hash,public_jwk,encrypted_grant,expires) VALUES(1,?,?,?,?,?)',x.subject,scope,key,encrypted,expiry).run()}
   if(result.meta?.changes!==1){await revokeNew(transport,grant,aud);return response({error:'device_registration_conflict'},409)}
   if(prior)await bestRevoke(k,prior,transport);
   grant=null;return response({registered:true,expires:x.expires,...(setup.v2?{deviceId:raw}:{})},200,[await deviceCookie(k,raw,expiry),await activeCookie(k,scope,expiry),cookie(SETUP,'',0),cookie('tflm_admin_session','',0),cookie('__Host-ulm_hub_session','',0)]);
  }catch{if(grant)await revokeNew(transport,grant,aud);return response({error:stage==='source'?'source_registration_unavailable':stage==='owner'?'owner_registry_unavailable':'device_registry_unavailable'},503)}
 }
 if(b.action==='status'){const u=await authenticateOwnerDevice(req,env,findActiveUser,transport);return u?response({authenticated:true}):response({error:'registered_browser_required'},401)}
 if(!['challenge','verify'].includes(b.action))return response({error:'forbidden'},403);
 try{
  // The random device identifier is not proof. Only the registered profile's
  // non-extractable key can sign a short-lived server challenge. Challenges
  // are stateless until successful proof, and never reveal registration state.
  if(valid43(b.deviceId)){
   if(b.action==='challenge'){
    const challenge=await signed(k.mac,{scope:await hash(b.deviceId),nonce:random(),exp:now()+120},'durable-resume');
    return response({challenge});
   }
   const c=await unsigned(k.mac,b.challenge,'durable-resume'),d=await lookup(env,b.deviceId);
   if(!c||!d||!durable(d.row)||c.scope!==d.scope||!valid43(c.nonce)||!await proof(JSON.parse(d.row.public_jwk),b.signature,'ulm-owner-active-v1|'+b.challenge))return response({error:'device_proof_failed'},403);
   await q(db,'DELETE FROM ulm_owner_device_request_nonce WHERE expires<=?',now()).run();
   const n=await q(db,'INSERT OR IGNORE INTO ulm_owner_device_request_nonce VALUES(?,?,?)',d.scope,await hash(c.nonce),c.exp+30).run();
   if(n.meta?.changes!==1)return response({error:'expired_device_challenge'},403);
   if(!await remoteActive(k,d.row,transport))return response({error:'owner_verification_failed'},401);
   if(!isOwner(await findActiveUser(db,OWNER))){await revokeRegistered(env,k,d,transport);return response({error:'owner_verification_failed'},401)}
   return response({authenticated:true},200,[await deviceCookie(k,d.id,0),await activeCookie(k,d.scope,0)]);
  }
  const d=await rowFor(req,env,k);if(!d||durable(d.row))return response({error:'registered_browser_required'},401);
  if(b.action==='challenge'){
   const challenge=random();const r=await q(db,'UPDATE ulm_owner_device_trust SET challenge_hash=?,challenge_expires=? WHERE slot=1 AND device_hash=? AND expires>?',await hash(challenge),now()+120,d.scope,now()).run();if(r.meta?.changes!==1)return response({error:'registered_browser_required'},401);return response({challenge});
  }
  if(!valid43(b.challenge)||!await proof(JSON.parse(d.row.public_jwk),b.signature,'ulm-owner-active-v1|'+b.challenge))return response({error:'device_proof_failed'},403);
  const r=await q(db,'UPDATE ulm_owner_device_trust SET challenge_hash=NULL,challenge_expires=NULL WHERE slot=1 AND device_hash=? AND challenge_hash=? AND challenge_expires>? AND expires>?',d.scope,await hash(b.challenge),now(),now()).run();if(r.meta?.changes!==1)return response({error:'expired_device_challenge'},403);
  if(!await remoteActive(k,d.row,transport)||!isOwner(await findActiveUser(db,OWNER)))return response({error:'owner_verification_failed'},401);
  return response({authenticated:true},200,[await activeCookie(k,d.scope,Number(d.row.expires))]);
 }catch{return response({error:'registered_browser_required'},401)}
}}
