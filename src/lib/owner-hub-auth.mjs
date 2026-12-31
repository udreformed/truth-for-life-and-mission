// TFLM legacy password is a site-wide admin secret, not a per-account secret.
// A central owner grant must not expose RTA/313 if the legacy site has more
// than one active admin. Keep all existing TFLM resource/author APIs unchanged.
const OWNER='thaigodpleasing@naver.com';
export function singleOwnerHubAuth(authenticate){
 return async (request,env)=>{
  const user=await authenticate(request,env);
  if(!user||user.role!=='admin'||user.email?.toLowerCase()!==OWNER)return user;
  const row=await env.DB.prepare("SELECT COUNT(*) AS active_admins FROM users WHERE active=1 AND role='admin'").bind().first();
  if(Number(row?.active_admins)!==1)return {...user,role:'hub_blocked'}; // hub exact-owner gate returns 403; no role mutation in source DB.
  // The original signed site session (or verified Access assertion) must stay
  // present; this digest is scoped to the hub and is never returned to clients.
  const cookie=(request.headers.get('cookie')||'').split(';').map(x=>x.trim()).find(x=>x.startsWith('tflm_admin_session='))||'';
  const assertion=request.headers.get('cf-access-jwt-assertion')||'';
  if(!cookie&&!assertion)return {...user,role:'hub_blocked'};
  const raw=new TextEncoder().encode(JSON.stringify([cookie,assertion]));
  const hubAuthRef=btoa(String.fromCharCode(...new Uint8Array(await crypto.subtle.digest('SHA-256',raw)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
  return {...user,hubAuthRef};
 };
}
