// Redraws public/og.png, the picture shown when the link is shared. Run after `pnpm build`: pnpm og
import { chromium } from "playwright-core";
import { preview } from "vite";

const server = await preview({ preview: { port: 4199, strictPort: true } });
const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, reducedMotion: "reduce", colorScheme: "light" });
await page.goto("http://localhost:4199/");
await page.addStyleTag({
  content: `
    .menubar, .dock, .skip, main > :not(.hero), .term__chips, .term form, .scenery__clouds { display: none !important; }
    .hero { --w: 540px !important; height: 630px; min-height: 0; padding: 0 !important; display: block !important; position: relative; }
    .laptop { position: absolute; left: 594px; top: 46px; }
    .term__screen { overflow: hidden; }
    .scenery__orb { transform: translate(500px, 60px) !important; }
    .og { position: absolute; left: 64px; top: 128px; width: 480px; color: #12342a; }
    .og b { display: block; font-size: 82px; font-weight: 800; line-height: 0.98; letter-spacing: -0.03em; }
    .og span { display: block; margin-top: 26px; font-size: 35px; font-weight: 700; line-height: 1.2; }
  `,
});
await page.evaluate(() => {
  const el = document.createElement("div");
  el.className = "og";
  el.innerHTML = "<b>Asish Mahapatra</b><span>Senior Software Engineer who ships.</span>";
  document.querySelector(".hero").append(el);
});
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(1500);
await page.screenshot({ path: "public/og.png" });
await browser.close();
await server.close();
