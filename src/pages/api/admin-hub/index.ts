import type { APIRoute } from "astro";
import { authenticateRequest } from "../../../lib/auth";
import { bindings } from "../../../lib/cloudflare";
import { ownerHubHandler } from "../../../lib/owner-hub.mjs";
import { singleOwnerHubAuth } from "../../../lib/owner-hub-auth.mjs";
export const POST: APIRoute = ({request})=>ownerHubHandler(singleOwnerHubAuth(authenticateRequest))(request,bindings);
