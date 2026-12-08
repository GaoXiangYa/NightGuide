import { cpSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();
const source = resolve(root, "public");
const target = resolve(root, "dist/build/h5");

if (!existsSync(source)) {
  console.warn("[pwa] public/ not found, skip");
  process.exit(0);
}
if (!existsSync(target)) {
  console.error("[pwa] dist/build/h5 not found, run uni build first");
  process.exit(1);
}
cpSync(source, target, { recursive: true });
console.log("[pwa] copied public/ -> dist/build/h5");
