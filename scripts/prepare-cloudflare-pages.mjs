import { splitGospelArchive } from "./prepare-gospel-archive.mjs";
import { cp, mkdir, rename, rm, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const clientDir = resolve(root, "dist/client");
const serverDir = resolve(root, "dist/server");
const pagesDir = resolve(root, "output/cloudflare-pages-upload");
const workerDir = resolve(pagesDir, "_worker.js");

await rm(pagesDir, { recursive: true, force: true });
await mkdir(pagesDir, { recursive: true });

// Cloudflare Pages serves static files from the output root.
await cp(clientDir, pagesDir, { recursive: true });
await splitGospelArchive(pagesDir);
// Public archive files must bypass the Astro catch-all route.
const routePath = resolve(pagesDir, "_routes.json");
let routes = { version: 1, include: ["/*"], exclude: [] };
try { routes = JSON.parse(await readFile(routePath,"utf8")); } catch {}
routes.exclude = [...new Set([...(routes.exclude ?? []), "/gospel-meditations", "/gospel-meditations/*"])];
await writeFile(routePath,JSON.stringify(routes,null,2)+"\n");
const headerPath=resolve(pagesDir,"_headers");
let headers="";try{headers=await readFile(headerPath,"utf8")}catch{}
if(!headers.includes("/gospel-meditations/\n"))headers+="\n/gospel-meditations/\n  Cache-Control: no-cache, max-age=0, must-revalidate\n/gospel-meditations/index.html\n  Cache-Control: no-cache, max-age=0, must-revalidate\n";
await writeFile(headerPath,headers);


// Pages advanced mode accepts a Worker directory named `_worker.js`.
await cp(serverDir, workerDir, { recursive: true });
await rename(resolve(workerDir, "entry.mjs"), resolve(workerDir, "index.js"));

console.log(`Prepared Cloudflare Pages output: ${pagesDir}`);
