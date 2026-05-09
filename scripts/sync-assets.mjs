import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "..");
const publicDir = resolve(root, "public");

if (!existsSync(publicDir)) mkdirSync(publicDir, { recursive: true });

const logo = resolve(root, "merit-logo.webp");
if (existsSync(logo)) {
  copyFileSync(logo, resolve(publicDir, "merit-logo.webp"));
}
