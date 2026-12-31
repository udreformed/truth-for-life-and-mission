// Production Pages historically exposes truth-for-life-and-mission under
// ANALYTICS_DB (verified same D1 ID as the project's original DB binding).
// Do not choose an arbitrary fallback; legacy/owner authentication and every
// authorization row check still run against the exact existing users table.
export function resolveProjectBindings(raw){
 return new Proxy(raw,{get(target,key){if(key==='DB')return Reflect.get(target,'DB',target)??Reflect.get(target,'ANALYTICS_DB',target);return Reflect.get(target,key,target)}});
}
