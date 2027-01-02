// Only known public entry routes can return from the unified admin page.
const ROOTS=Object.freeze({
  'tflm-ko':'/ko/', 'tflm-th':'/th/', 'tflm-en':'/en/',
  '313-ko':'https://bible-reading-313.pages.dev/#together',
  rta:'https://rta-learning-pilot.thaigodpleasing.chatgpt.site/'
});
const LABELS=Object.freeze({'tflm-ko':'TFLM으로 돌아가기','tflm-th':'TFLM으로 돌아가기','tflm-en':'TFLM으로 돌아가기','313-ko':'313으로 돌아가기',rta:'RTA로 돌아가기'});
const PUBLIC_PATH=/^\/(ko|th|en)(?:\/?|\/(?:about|privacy|terms|search|courses|useful-sites|bible-reading(?:\/365)?|library(?:\/[A-Za-z0-9][A-Za-z0-9_-]{0,179})?)\/?)$/;
export function resolveAdminReturn(from, path) {
 const valid=typeof from==='string'&&Object.hasOwn(ROOTS,from);
 const key=valid?from:'tflm-th';
 const m=typeof path==='string'&&path.length<=220&&path.match(PUBLIC_PATH);
 const safePath=key.startsWith('tflm-')&&m&&m[1]===key.slice(5)?path:null;
 return {valid,key,path:safePath,href:safePath||ROOTS[key],label:LABELS[key]};
}
export function adminEntryHref(lang,path) {
 const result=resolveAdminReturn('tflm-'+lang,path);
 const query=new URLSearchParams({from:result.key});
 if(result.path)query.set('return',result.path);
 return '/admin/?'+query;
}
export function ownerLinkAuthHint(cookie,access) {
 const raw=String(cookie??'');
 return /(?:^|;\s*)tflm_admin_session=/.test(raw)||!!access||
  (/(?:^|;\s*)__Host-ulm_owner_device=/.test(raw)&&/(?:^|;\s*)__Host-ulm_owner_active=/.test(raw));
}
