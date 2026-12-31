import type { APIRoute } from "astro";
import { findActiveUser } from "../../../lib/auth";
import { bindings } from "../../../lib/cloudflare";
import { ownerDeviceHandler } from "../../../lib/owner-device-auth.mjs";
export const POST: APIRoute = ({request})=>ownerDeviceHandler(findActiveUser)(request,bindings);
