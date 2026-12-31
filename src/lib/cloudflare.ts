import { env } from "cloudflare:workers";
import { resolveProjectBindings } from "./project-db-binding.mjs";

export const bindings = resolveProjectBindings(env as unknown as CloudflareEnv) as CloudflareEnv;
