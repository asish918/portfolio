// Renders the app to HTML so the page is readable before (or without) JavaScript.
import { readFileSync, rmSync, writeFileSync } from "node:fs";

const { render } = await import("../.prerender/entry-server.js");
const file = new URL("../dist/index.html", import.meta.url);
const html = readFileSync(file, "utf8");
if (!html.includes("<!--app-->")) throw new Error("Prerender marker missing from dist/index.html");

// Chat apps and social sites only load share images from full URLs, so they need to know where the site lives.
const site = process.env.SITE_URL?.replace(/\/*$/, "/");
let page = html.replace("<!--app-->", () => render());
if (site) {
  const image = /(<meta property="og:image" content=")[^"]*(")/;
  if (!image.test(page)) throw new Error("og:image missing from dist/index.html");
  page = page
    .replace(image, (_, a, b) => `${a}${new URL("og.png", site)}${b}`)
    .replace("</head>", () => `  <meta property="og:url" content="${site}" />\n    <link rel="canonical" href="${site}" />\n  </head>`);
} else console.warn("SITE_URL is not set: shared links will have no preview image.");
writeFileSync(file, page);
rmSync(new URL("../.prerender", import.meta.url), { recursive: true });
console.log("Prerendered dist/index.html");
