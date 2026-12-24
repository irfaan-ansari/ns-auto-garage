import { cpSync, existsSync, rmSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const source = resolve(root, "apps/web/.vercel/output");
const target = resolve(root, ".vercel/output");

if (!existsSync(join(source, "config.json"))) {
  throw new Error(
    "Nitro Vercel output not found at apps/web/.vercel/output — ensure nitro({ preset: 'vercel' }) is enabled.",
  );
}

rmSync(target, { recursive: true, force: true });
cpSync(source, target, { recursive: true, verbatimSymlinks: true });
console.log("Synced Nitro Vercel output to .vercel/output");
