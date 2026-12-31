import type { APIRoute } from "astro";
import { authenticateRequest } from "../../../lib/auth";
import { bindings } from "../../../lib/cloudflare";
import { ownerDeviceVerified } from "../../../lib/owner-device-auth.mjs";
import { statisticsHandler } from "../../../lib/admin-statistics.mjs";
export const GET: APIRoute = ({request})=>statisticsHandler(authenticateRequest,ownerDeviceVerified)(request,bindings);
