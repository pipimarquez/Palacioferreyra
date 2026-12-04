import { cpSync, mkdirSync, readdirSync, rmSync } from "node:fs";

rmSync("dist", { recursive: true, force: true });
mkdirSync("dist", { recursive: true });

for (const name of readdirSync(".")) {
  if (name.endsWith(".html")) cpSync(name, `dist/${name}`);
}

for (const entry of ["css", "js", "assets", ".nojekyll"]) {
  cpSync(entry, `dist/${entry}`, { recursive: true });
}

cpSync("index.html", "dist/404.html");
