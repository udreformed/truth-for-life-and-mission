// Unified hub is only accessible from the explicitly registered owner browser.
// Original TFLM admin/author APIs keep their independent existing login methods.
import { ownerDeviceVerified } from './owner-device-auth.mjs';
const OWNER='thaigodpleasing@naver.com';
export function singleOwnerHubAuth(authenticate){
 return async(request,env)=>{
  const u=await authenticate(request,env);
  if(!u||u.role!=='admin'||u.email?.toLowerCase()!==OWNER)return u;
  const proof=u[ownerDeviceVerified];
  if(typeof proof!=='string'||!/^[A-Za-z0-9_-]{43}$/.test(proof))return {...u,role:'hub_blocked'};
  return {...u,hubAuthRef:proof};
 };
}
