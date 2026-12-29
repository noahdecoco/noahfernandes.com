// last step of the build: puts each page's text into its HTML, so search engines
// and AI assistants that don't run JavaScript can read the site too.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { pages } from "../node_modules/.prerender/prerender.js";

const EMPTY = '<div id="root"></div>';

for (const [file, render] of Object.entries(pages)) {
  const path = `dist/${file}`;
  const page = readFileSync(path, "utf8");
  if (!page.includes(EMPTY)) throw new Error(`${path}: no empty #root found`);
  const body = render();
  // every image in the text must be one the site really has
  for (const [, asset] of body.matchAll(/src="(\/assets\/[^"]+)"/g)) {
    if (!existsSync(`dist${asset}`)) throw new Error(`${file}: missing ${asset}`);
  }
  writeFileSync(path, page.replace(EMPTY, () => `<div id="root">${body}</div>`));
  console.log(`prerendered ${file}`);
}
