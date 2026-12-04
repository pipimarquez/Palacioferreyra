import { cpSync, mkdirSync, rmSync } from "node:fs";

rmSync("dist", { recursive: true, force: true });
mkdirSync("dist", { recursive: true });

for (const entry of [
  "index.html",
  "login.html",
  "comprar.html",
  "confirmacion.html",
  "css",
  "js",
  "assets",
  ".nojekyll",
]) {
  cpSync(entry, `dist/${entry}`, { recursive: true });
}

cpSync("index.html", "dist/404.html");
