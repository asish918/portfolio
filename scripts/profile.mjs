// Draws the GitHub profile README: one tall sky, cut into clickable slices.
// Run with the profile repo's folder: pnpm readme ../asish918
//
// GitHub shows each SVG as a plain picture, so everything is self-contained: lettering is
// outlined, logos are inlined, and motion is CSS inside the file.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import * as fontkit from "fontkit";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createServer } from "vite";
import { github } from "./github.mjs";
import { ArrowUpRight, FileText, Mail, MountainSnow, Laptop, Moon, Volume2 } from "lucide-react";

const out = process.argv[2];
if (!out) throw new Error("Where is the profile repo? pnpm readme <folder>");

const vite = await createServer({ server: { middlewareMode: true }, appType: "custom", logLevel: "error" });
const { ART, SIZE } = await vite.ssrLoadModule("/src/components/Landmarks.tsx");
const { ROLES, LINKS } = await vite.ssrLoadModule("/src/data/career.ts");
const { scatter } = await vite.ssrLoadModule("/src/scatter.ts");
await vite.close();
const USER = "asish918";
const stats = await github(USER);

const W = 1280;
const SITE = "https://asish918.github.io/portfolio/";
const INK = "#12342a";
const COLOURS = {
  plain: ["#fbfaf3", "#cbcfc0", INK],
  leaf: ["#1f6b50", "#114534", "#f6fbf4"],
  sun: ["#f9c846", "#c9951b", INK],
  rose: ["#ff9aa8", "#cf6374", INK],
  sky: ["#6cb8ea", "#3a82b5", INK],
};

/* ---------- Lettering ---------- */
const open = (pkg, file) => fontkit.create(readFileSync(`node_modules/@fontsource-variable/${pkg}/files/${file}-wght-normal.woff2`));
const latin = open("national-park", "national-park-latin");
const devanagari = open("baloo-2", "baloo-2-devanagari");
const cuts = new Map();
const cut = (font, wght) => {
  const key = `${font === latin}${wght}`;
  if (!cuts.has(key)) cuts.set(key, font.getVariation({ wght }));
  return cuts.get(key);
};
const n = (v) => String(Math.round(v * 10) / 10);
/** Each letter as { d, x, w }, laid out from x = 0. */
function letters(str, size, wght, font = latin) {
  const f = cut(font, wght);
  const run = f.layout(str);
  const s = size / f.unitsPerEm;
  let x = 0;
  return run.glyphs.map((g, i) => {
    const p = run.positions[i];
    const at = x + p.xOffset * s;
    const d = g.path.scale(s, -s).translate(at, -p.yOffset * s).toSVG().replace(/-?\d+\.\d+/g, (v) => n(Number(v)));
    const l = { d, x, w: p.xAdvance * s };
    x += l.w;
    return l;
  });
}
const width = (str, size, wght, font) => letters(str, size, wght, font).reduce((a, l) => a + l.w, 0);
function text(str, x, y, size, { wght = 700, fill = INK, anchor = "start", font } = {}) {
  const ls = letters(str, size, wght, font);
  const w = ls.reduce((a, l) => a + l.w, 0);
  const left = anchor === "middle" ? x - w / 2 : anchor === "end" ? x - w : x;
  return `<path transform="translate(${n(left)} ${n(y)})" fill="${fill}" d="${ls.map((l) => l.d).join("")}"/>`;
}
function wrap(str, max, size, wght) {
  const lines = [""];
  for (const word of str.split(" ")) {
    const next = `${lines.at(-1)} ${word}`.trim();
    if (width(next, size, wght) > max) lines.push(word);
    else lines[lines.length - 1] = next;
  }
  return lines;
}
/** The same number of lines, as even as they'll go. */
function balance(str, max, size, wght) {
  const { length } = wrap(str, max, size, wght);
  let tight = max;
  while (wrap(str, tight - 8, size, wght).length === length && tight > 60) tight -= 8;
  return wrap(str, tight, size, wght);
}

/* ---------- The world: one sky, top to bottom ---------- */
const HEIGHT = { hero: 846, dock: 190, "sde-3": 684, "sde-2": 620, "sde-1": 684, intern: 560, projects: 150, planets1: 352, planets2: 350, toolbox: 580, city: 800, footer: 500 };
const TOP = {};
let total = 0;
for (const [id, h] of Object.entries(HEIGHT)) {
  TOP[id] = total;
  total += h;
}
const SKY = [
  [0, "#8accea"], [TOP.dock, "#a5dbf0"], [TOP["sde-3"], "#7cc6ef"], [TOP["sde-3"] + 420, "#a9dcf0"],
  [TOP["sde-2"] + 120, "#ffdf94"], [TOP["sde-2"] + 460, "#f0855c"], [TOP["sde-1"] + 160, "#b0668f"], [TOP["sde-1"] + 460, "#4a3f86"],
  [TOP.intern + 160, "#1c2c60"], [TOP.projects + 200, "#0c1838"], [TOP.toolbox + 300, "#0f1d42"], [TOP.city + 500, "#22376a"],
  [TOP.footer, "#3f4f80"], [TOP.footer + 120, "#76598a"], [TOP.footer + 200, "#e39a80"], [TOP.footer + 280, "#ffd774"], [total, "#ffd774"],
];
const sky = `<linearGradient id="sky" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="${total}">${SKY.map(([y, c]) => `<stop offset="${(y / total).toFixed(4)}" stop-color="${c}"/>`).join("")}</linearGradient>`;

const CSS = `
.drift,.float,.bob,.plane,.wheel,.flow,.hook,.flame,.nod,.wave,.eyes,.sway,.heart,.tap,.sun{transform-box:fill-box;transform-origin:center}
@media (prefers-reduced-motion:no-preference){
.drift{animation:drift 22s ease-in-out infinite alternate}@keyframes drift{from{transform:translateX(-26px)}to{transform:translateX(30px)}}
.float{animation:float 5s ease-in-out infinite alternate}@keyframes float{from{transform:translateY(-5px)}to{transform:translateY(7px)}}
.star{animation:blink 4s ease-in-out infinite}
.blink{animation:blink 1.4s ease-in-out infinite}@keyframes blink{50%{opacity:.25}}
.bob{animation:bob 3.6s ease-in-out infinite alternate}@keyframes bob{to{transform:translateY(-14px)}}
.windows rect{animation:lights 5s steps(1) infinite}.windows rect:nth-child(3n){animation-delay:-1.7s}.windows rect:nth-child(4n+1){animation-delay:-3.1s}
@keyframes lights{0%,80%,100%{fill:#f9c846}55%{fill:#7d93a8}}
.waves path{animation:ping 1.8s ease-out infinite}.waves path:last-child{animation-delay:.3s}@keyframes ping{0%,100%{opacity:0}35%{opacity:1}}
.wheel{animation:spin 9s linear infinite}@keyframes spin{to{transform:rotate(360deg)}}
.flow{animation:flow 1.6s linear infinite}@keyframes flow{to{transform:translateX(40px)}}
.plane{animation:takeoff 8s ease-in-out infinite}
@keyframes takeoff{0%,14%{transform:none;opacity:1}60%{transform:translate(110px,-130px) rotate(-20deg);opacity:1}67%{transform:translate(150px,-160px) rotate(-20deg);opacity:0}68%{transform:translate(-110px,0);opacity:0}78%{opacity:1}100%{transform:none;opacity:1}}
.hook{animation:hook 4s ease-in-out infinite alternate}@keyframes hook{to{transform:translateX(-62px)}}
.flame{transform-origin:bottom;animation:flame 420ms ease-in-out infinite alternate}@keyframes flame{from{transform:scale(.94,1.06)}to{transform:scale(1.06,.92)}}
.nod{animation:nod 900ms ease-in-out infinite alternate}@keyframes nod{to{transform:translateY(-4px) rotate(3deg)}}
.wave{transform-origin:bottom left;animation:wave 900ms ease-in-out infinite alternate}@keyframes wave{from{transform:rotate(-6deg)}to{transform:rotate(16deg)}}
.eyes{animation:eyes 5s infinite}@keyframes eyes{0%,93%,100%{transform:none}95%{transform:scaleY(.12)}}
.sway{transform-origin:right;animation:sway 1.6s ease-in-out infinite alternate}@keyframes sway{from{transform:skewY(-4deg)}to{transform:skewY(5deg)}}
.heart{animation:heart 1.8s cubic-bezier(.77,0,.175,1) infinite}@keyframes heart{0%,40%,100%{transform:scale(1)}12%{transform:scale(1.18)}22%{transform:scale(1)}30%{transform:scale(1.1)}}
.tap{animation:tap 7s cubic-bezier(.23,1,.32,1) infinite}@keyframes tap{0%,5%,100%{transform:none}2%{transform:translateY(9px)}}
.sun{animation:sunrise 9s ease-in-out infinite alternate}@keyframes sunrise{from{transform:translateY(14px)}to{transform:translateY(-10px)}}
}`;

const icon = (Icon, x, y, size, colour) => renderToStaticMarkup(createElement(Icon, { x, y, width: size, height: size, color: colour, strokeWidth: 2.2 }));
const cloud = (x, y, s, o = 0.85) => `<g transform="translate(${x} ${y}) scale(${s})" opacity="${o}"><path class="drift" style="animation-delay:-${n(scatter(x) * 20)}s" d="M20 60a28 28 0 0 1 6-55 44 44 0 0 1 82-6 32 32 0 0 1 48 22 20 20 0 0 1-2 39z" fill="#fff"/></g>`;
/** `clear` is a [left, top, right, bottom] box to keep empty, for lettering. */
const stars = (count, h, seed, o = 1, clear = [0, 0, 0, 0]) =>
  `<g fill="#fff" opacity="${o}">${Array.from({ length: count }, (_, i) => [i, Math.round(scatter(i + seed) * W), Math.round(scatter(i + seed + 400) * h)]).filter(([, x, y]) => x < clear[0] || x > clear[2] || y < clear[1] || y > clear[3]).map(([i, x, y]) => `<circle ${i % 4 ? "" : `class="star" style="animation-delay:-${n(scatter(i + seed) * 4)}s" `}cx="${x}" cy="${y}" r="${n(1.2 + scatter(i + seed + 800) * 1.8)}"/>`).join("")}</g>`;
const TREE = {
  conifer: (c, snow) => `<path d="M-5 0v-22H5V0z" fill="#7a4a2a"/><path d="M-32-20 0-66 32-20zM-25-48 0-88 25-48zM-17-76 0-108 17-76z" fill="${c}"/>${snow ? '<path d="M-10-90 0-108l10 18-5 4-5-4-5 4z" fill="#fff"/>' : ""}`,
  round: (c) => `<path d="M-5 0v-40H5V0z" fill="#7a4a2a"/><circle cy="-62" r="32" fill="${c}"/>`,
};
const tree = (kind, x, y, s, c, snow) => `<g transform="translate(${x} ${y}) scale(${s})">${TREE[kind](c, snow)}</g>`;

/** A keycap drawn face on, with its legend given as markup around (0, 0). */
function cap(x, y, w, h, colour, legend, { r = 16, depth = 12 } = {}) {
  const [face, side] = COLOURS[colour];
  return `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h + depth)}" rx="${r}" fill="${side}"/><rect x="${n(x + w * 0.035 + 2)}" y="${n(y + 3)}" width="${n(w * 0.93 - 4)}" height="${n(h - 3)}" rx="${r * 0.75}" fill="${face}"/><path d="M${n(x + r + 4)} ${n(y + 6)}h${n(w - 2 * r - 8)}" stroke="#fff" stroke-opacity=".45" stroke-width="3" stroke-linecap="round"/><g transform="translate(${n(x + w / 2)} ${n(y + h / 2)})">${legend}</g>`;
}

function save(name, label, body, { x = 0, w = W, slice = name, round = "", css = "" } = {}) {
  const h = HEIGHT[slice];
  const R = 40;
  const clip =
    round === "top" ? `M0 ${h}V${R}a${R} ${R} 0 0 1 ${R}-${R}H${W - R}a${R} ${R} 0 0 1 ${R} ${R}V${h}z`
    : round === "bottom" ? `M0 0V${h - R}a${R} ${R} 0 0 0 ${R} ${R}H${W - R}a${R} ${R} 0 0 0 ${R}-${R}V0z`
    : `M${x} 0h${w}v${h}h-${w}z`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${label}"><title>${label}</title><style>${CSS}${css}</style><defs>${sky}<clipPath id="edge"><path d="${clip}"/></clipPath></defs><g class="world" clip-path="url(#edge)"><rect class="world" transform="translate(0 ${-TOP[slice]})" width="${W}" height="${total}" fill="url(#sky)"/>${body}</g></svg>\n`;
  writeFileSync(join(out, "world", `${name}.svg`), svg.replace(/\n(?=[.@}])/g, ""));
  return svg.length;
}

/* ---------- The laptop ---------- */
const LOOP = 15;
/** Values that hold until the next one: [[seconds, css], …]. */
const hold = (name, frames) => `@keyframes ${name}{${frames.map(([t, v]) => `${((t / LOOP) * 100).toFixed(2)}%{${v}}`).join("")}}`;

function hero() {
  const cx = W / 2;
  const [y0, y1] = [448, 712];
  const [a, b] = [420, 520];
  /** The deck in perspective: u across, v towards you, both 0 to 1. */
  const P = (u, v) => {
    const half = 1 / ((1 - v) / a + v / b);
    return [cx + (u * 2 - 1) * half, y0 + ((y1 - y0) * (half - a)) / (b - a)];
  };
  const quad = (u0, v0, u1, v1, r = 9, dy = 0) => {
    const pts = [P(u0, v0), P(u1, v0), P(u1, v1), P(u0, v1)].map(([x, y]) => [x, y + dy]);
    return `${pts.map((p, i) => {
      const prev = pts[(i + 3) % 4];
      const next = pts[(i + 1) % 4];
      const to = (q) => { const d = Math.hypot(q[0] - p[0], q[1] - p[1]); return [p[0] + ((q[0] - p[0]) * r) / d, p[1] + ((q[1] - p[1]) * r) / d]; };
      const [s, e] = [to(prev), to(next)];
      return `${i ? "L" : "M"}${n(s[0])} ${n(s[1])}Q${n(p[0])} ${n(p[1])} ${n(e[0])} ${n(e[1])}`;
    }).join("")}z`;
  };
  /** Lays a flat drawing on the deck, around the point (u, v). */
  const lay = (u, v, body) => {
    const e = 0.001;
    const [p, px, py] = [P(u, v), P(u + e, v), P(u, v + e)];
    const [U, V] = [940 * e, 400 * e];
    return `<g class="world" transform="matrix(${[(px[0] - p[0]) / U, (px[1] - p[1]) / U, (py[0] - p[0]) / V, (py[1] - p[1]) / V].map((k) => k.toFixed(4)).join(" ")} ${n(p[0])} ${n(p[1])})">${body}</g>`;
  };

  // Keys: 18 columns, 3 rows, spelling the name.
  const keys = [];
  const [L, T, CW, RH] = [0.03, 0.08, 0.94 / 18, 0.2];
  const key = (id, col, span, row, colour, legend) => keys.push({ id, col, span, row, colour, legend });
  const letter = (c, colour) => text(c, 0, 19, 54, { wght: 800, anchor: "middle", fill: COLOURS[colour][2] });
  const mix = ["sun", "leaf", "plain", "rose", "plain", "leaf", "plain", "sun", "plain", "rose", "plain", "leaf", "plain", "sun"];
  [..."ASISH"].forEach((c, i) => key(c + i, i * 2, 2, 0, mix[i], letter(c, mix[i])));
  [..."MAHAPATRA"].forEach((c, i) => key(c + (i + 5), i * 2, 2, 1, mix[i + 5], letter(c, mix[i + 5])));
  key("sound", 10, 2, 0, "plain", icon(Volume2, -18, -18, 36, INK));
  key("theme", 12, 2, 0, "plain", icon(Moon, -18, -18, 36, INK));
  key("delete", 14, 4, 0, "rose", text("delete", 0, 10, 30, { anchor: "middle" }));
  key("esc", 0, 4, 2, "plain", text("esc", 0, 10, 30, { anchor: "middle" }));
  key("space", 4, 9, 2, "leaf", "");
  key("enter", 13, 5, 2, "sun", text("enter", 0, 10, 30, { anchor: "middle" }));

  // What gets typed, and which keys go down for it.
  const COMMANDS = [
    { cmd: "whoami", reply: "I build fast, weird, well-made things.", at: 1, step: 0.16, until: 6.6, fill: "#eaf4ed" },
    { cmd: "sudo hire asish", reply: "Access granted. Excellent choice.", at: 7.4, step: 0.12, until: 14.6, fill: "#7df0c4" },
  ];
  let css = "";
  let typed = "";
  const caret = [[0, "transform:none"]];
  const presses = new Map();
  const used = {};
  const press = (id, t) => presses.set(id, [...(presses.get(id) ?? []), t]);
  const [tx, ty] = [cx - 372, 320];
  COMMANDS.forEach(({ cmd, reply, at, step, until, fill }, c) => {
    const ls = letters(cmd, 38, 600);
    ls.forEach((l, i) => {
      const t = at + i * step;
      typed += `<path class="t${c}_${i}" ${c ? 'opacity="0"' : ""} transform="translate(${tx + 62} ${ty})" fill="#fff" d="${l.d}"/>`;
      css += `.t${c}_${i}{animation:t${c}_${i} ${LOOP}s steps(1,end) infinite}${hold(`t${c}_${i}`, [[0, "opacity:0"], [t, "opacity:1"], [until, "opacity:0"], [LOOP, "opacity:0"]])}`;
      caret.push([t, `transform:translateX(${n(l.x + l.w)}px)`]);
      const ch = cmd[i].toUpperCase();
      if (ch === " ") press("space", t);
      const match = keys.filter((k) => k.id.length < 4 && k.id[0] === ch && /\d/.test(k.id));
      if (match.length) {
        used[ch] = (used[ch] ?? -1) + 1;
        press(match[used[ch] % match.length].id, t);
      }
    });
    const done = at + ls.length * step + 0.25;
    press("enter", done - 0.05);
    caret.push([until, "transform:none"]);
    typed += `<g class="r${c}" ${c ? 'opacity="0"' : ""}>${text(reply, tx, ty + 56, 36, { wght: c ? 750 : 600, fill })}</g>`;
    css += `.r${c}{animation:r${c} ${LOOP}s steps(1,end) infinite}${hold(`r${c}`, [[0, "opacity:0"], [done, "opacity:1"], [until, "opacity:0"], [LOOP, "opacity:0"]])}`;
  });
  css += `.caret{animation:caret ${LOOP}s steps(1,end) infinite}${hold("caret", [...caret, [LOOP, "transform:none"]])}`;

  const board = keys.map(({ id, col, span, row, colour, legend }, i) => {
    const [face, side] = COLOURS[colour];
    const [u0, u1] = [L + col * CW + 0.0035, L + (col + span) * CW - 0.0035];
    const [v0, v1] = [T + row * RH + 0.008, T + (row + 1) * RH - 0.018];
    const times = presses.get(id);
    if (times) {
      css += `.k${i}{animation:k${i} ${LOOP}s linear infinite}@keyframes k${i}{0%{transform:none}${times.map((t) => [[t - 0.05, "none"], [t, "translateY(7px)"], [t + 0.07, "translateY(7px)"], [t + 0.2, "none"]].map(([s, v]) => `${((s / LOOP) * 100).toFixed(2)}%{transform:${v}}`).join("")).join("")}100%{transform:none}}`;
    }
    return `<path d="${quad(u0, v0, u1, v1, 9, 9)}" fill="${side}"/><path d="${quad(u0, v0, u1, v1, 9, 5)}" fill="${side}"/><g class="k${i}"><path d="${quad(u0 + 0.003, v0, u1 - 0.003, v1 - 0.006, 8)}" fill="${face}"/>${legend && lay((u0 + u1) / 2, (v0 + v1) / 2, legend)}</g>`;
  }).join("");
  css = `@media (prefers-reduced-motion:no-preference){${css}}`;

  const namaste = "नमस्ते";
  const hello = width(namaste, 82, 750, devanagari);
  const flowers = [[190, "#ff9aa8"], [236, "#f9c846"], [1046, "#fbfaf3"], [1100, "#ff9aa8"], [1012, "#f9c846"]];
  const body = `
    <circle class="float" cx="1130" cy="150" r="66" fill="#fff3b8"/>
    ${cloud(26, 120, 1.05)}${cloud(1040, 250, 0.95)}${cloud(40, 430, 0.7, 0.7)}
    <g transform="translate(0 28)"><path d="M70 690q570-52 1140 0l-34 34-70 10-60 34-90-10-80 34-96-12-120 34-130-22-90 14-100-40-90 6-84-40-100-8z" fill="#4a3524"/>
    <path d="M1210 690l-34 34-70 10-60 34-90-10-80 34-96-12-120 34 60-60 110-6 90-34 120-14 80-36z" fill="#342417"/>
    <path d="M58 684q582-64 1164 0 14 20-10 30-40-14-74 2t-80 0-88 4-90-2-84 4-92-4-84 4-90-4-88 2-84-4-80 4-74-4-68 0-68-6q-20-6-10-26z" fill="#5fa24f"/>
    <path d="M58 684q582-64 1164 0-582-30-1164 0z" fill="#92ce62"/>
    ${tree("round", 134, 684, 1.15, "#2f8d6b")}${tree("round", 84, 690, 0.8, "#3fae83")}${tree("conifer", 1150, 688, 1.15, "#2f8d6b")}${tree("conifer", 1194, 692, 0.8, "#1f6b50")}
    ${flowers.map(([x, c]) => `<path d="M${x} 690v-16" stroke="#1f6b50" stroke-width="4"/><circle cx="${x}" cy="670" r="8" fill="${c}"/>`).join("")}</g>
    <ellipse cx="${cx}" cy="728" rx="546" ry="16" fill="${INK}" opacity=".28"/>
    <rect x="${cx - 420}" y="34" width="840" height="420" rx="26" fill="#a9b9ae"/>
    <rect x="${cx - 416}" y="37" width="832" height="420" rx="23" fill="#071a14"/>
    <circle cx="${cx}" cy="51" r="4" fill="#34594b"/>
    <rect x="${cx - 400}" y="64" width="800" height="372" rx="10" fill="#0b221b"/>
    ${text(namaste, tx, 164, 82, { wght: 750, fill: "#f9c846", font: devanagari })}
    ${text(",", tx + hello + 2, 164, 86, { wght: 800, fill: "#f9c846" })}${text("I'm Asish.", tx + hello + 46, 164, 86, { wght: 800, fill: "#fff" })}
    ${text("Senior Software Engineer who ships.", tx, 232, 44, { wght: 650, fill: "#cfe4d6" })}
    ${text("~", tx, ty, 38, { wght: 700, fill: "#7df0c4" })}<path d="M${tx + 32} ${ty - 22}l9 10-9 10" fill="none" stroke="#7df0c4" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    ${typed}
    <g class="caret" transform="translate(${n(width(COMMANDS[0].cmd, 38, 600))} 0)"><rect class="blink" x="${tx + 66}" y="${ty - 30}" width="17" height="36" rx="3" fill="#7df0c4"/></g>
    <path d="${quad(0, 0, 1, 1, 24, 18)}" fill="#7f9187"/><path d="${quad(0, 0, 1, 1, 24)}" fill="#c9d6cb"/>
    <path d="M${cx - 300} 448h600v9h-600z" fill="#5d7067"/>
    <path d="${quad(L - 0.008, T - 0.02, 1 - L + 0.008, T + 3 * RH + 0.012, 12)}" fill="#8fa398"/>
    ${board}
    <path d="${quad(0.33, 0.735, 0.67, 0.965, 12)}" fill="#b5c5b9" stroke="#9db0a3" stroke-width="2"/>`;
  return save("hero", "A laptop on a floating island. The keyboard spells Asish Mahapatra. The screen says: Namaste, I'm Asish. Senior Software Engineer who ships.", body, { round: "top", css });
}

/* ---------- The dock: five keys, five links ---------- */
const DOCK = [
  ["portfolio", "Portfolio", Laptop, "sun"],
  ["career", "Career", MountainSnow, "leaf"],
  ["resume", "Resume", FileText, "sky"],
  ["linkedin", "LinkedIn", null, "plain"],
  ["contact", "Say hello", Mail, "rose"],
];
const logo = (name, x, y, s) => `<image x="${n(x)}" y="${n(y)}" width="${s}" height="${s}" href="data:image/svg+xml;base64,${readFileSync(`public/icons/${name}.svg`).toString("base64")}"/>`;
function dock() {
  const w = W / DOCK.length;
  DOCK.forEach(([id, label, Icon, colour], i) => {
    const ink = COLOURS[colour][2];
    const legend = `${Icon ? icon(Icon, -25, -50, 50, ink) : logo("linkedin", -23, -48, 46)}${text(label, 0, 42, 40, { wght: 750, anchor: "middle", fill: ink })}`;
    save(`key-${id}`, label, `<g class="tap" style="animation-delay:${n(i * 0.16 + 2)}s">${cap(i * w + 16, 22, w - 32, 130, colour, legend, { r: 22, depth: 15 })}</g>`, { x: i * w, w, slice: "dock" });
  });
}

/* ---------- Career: an island per role ---------- */
const HEADLINE = {
  "agent-harness": ["25+", "tested screens in 2 weeks"],
  "performance-management": ["Zero", "downtime, moving to CDK"],
  mentoring: ["30+", "engineering interns led"],
  "pilot-scheduler": ["100%", "feature parity, Knockout.js to React"],
  "real-time-events": ["Live", "from Postgres to the browser"],
  "talent-acquisition": ["15+", "screens in a single sprint"],
  "telecom-charging": ["~33%", "lower latency"],
  "performance-assessment": ["~90%", "lower infrastructure cost"],
  "hotel-booking": ["Multi-tenant", "bookings, consistent under contention"],
};
const CAMP = {
  "sde-3": { colour: "sun", lip: "#ffffff", rock: "#2c3568", deep: "#1f264f", tree: "conifer", leaf: "#41589c", snow: true, x: 60, w: 1160, plaque: 60 },
  "sde-2": { colour: "rose", lip: "#eba03c", rock: "#60302b", deep: "#46211f", tree: "round", leaf: "#cf6a30", x: 440, w: 780, plaque: 50 },
  "sde-1": { colour: "leaf", lip: "#3fae83", rock: "#12463a", deep: "#0b3229", tree: "conifer", leaf: "#2f8d6b", x: 60, w: 1160, plaque: 60 },
  intern: { colour: "sky", lip: "#92ce62", rock: "#4a3524", deep: "#342417", tree: "round", leaf: "#5fa24f", x: 60, w: 620, plaque: 704 },
};
const JAG = [[0, 0], [1, 0], [0.97, 0.24], [0.91, 0.3], [0.86, 0.58], [0.79, 0.52], [0.72, 0.82], [0.64, 0.7], [0.57, 1], [0.49, 0.78], [0.42, 0.92], [0.34, 0.6], [0.27, 0.68], [0.19, 0.38], [0.1, 0.44], [0.04, 0.2]];
const DEEP = [[1, 0], [0.97, 0.24], [0.91, 0.3], [0.86, 0.58], [0.79, 0.52], [0.72, 0.82], [0.64, 0.7], [0.57, 1], [0.49, 0.78], [0.42, 0.92], [0.45, 0.62], [0.54, 0.7], [0.61, 0.44], [0.7, 0.52], [0.78, 0.26], [0.88, 0.22]];

function island(role) {
  const c = CAMP[role.id];
  const h = HEIGHT[role.id];
  const wide = role.projects.length === 3;
  const ground = wide ? 378 : role.id === "sde-2" ? 326 : 256;
  const foot = ground + 206;
  const col = c.w / role.projects.length;
  const poly = (pts) => pts.map(([x, y]) => `${n(c.x + x * c.w)},${n(foot - 1 + y * 82)}`).join(" ");
  let lip = `M${c.x} ${ground + 14}V${ground - 4}q0-10 12-10h${c.w - 24}q12 0 12 10v18`;
  const bumps = Math.round(c.w / 48);
  for (let i = bumps; i > 0; i--) lip += `q${n(-c.w / bumps / 2)} 26 ${n(-c.w / bumps)} 0`;

  const projects = role.projects.map((p, i) => {
    const x = c.x + i * col;
    const [sw, sh] = SIZE[p.id];
    const s = Math.min(0.92, (wide ? 204 : 214) / sh);
    const art = renderToStaticMarkup(createElement("g", null, ART[p.id]))
      .replace(/<text x="(\d+)" y="([\d.]+)"[^>]*font-size="(\d+)"[^>]*fill="([^"]+)"[^>]*>([^<]+)<\/text>/g, (_, tx, ty, size, fill, str) => text(str, Number(tx), Number(ty), Number(size), { wght: 800, anchor: "middle", fill }));
    const [big, small] = HEADLINE[p.id];
    return `${tree(c.tree, x + col * 0.5 - (sw * s) / 2 - 30, ground - 8, 0.72, c.leaf, c.snow)}${tree(c.tree, x + col * 0.5 + (sw * s) / 2 + 34, ground - 8, 0.92, c.leaf, c.snow)}
      <g transform="translate(${n(x + (col - sw * s) / 2)} ${n(ground - 10 - sh * s)}) scale(${n(s * 100) / 100})">${art}</g>
      ${text(p.name, x + 30, ground + 62, 28, { wght: 700, fill: "#ffd866" })}
      ${text(big, x + 30, ground + 134, 76, { wght: 800, fill: "#fff" })}
      ${balance(small, col - 50, 31, 600).map((l, j) => text(l, x + 30, ground + 174 + j * 34, 31, { wght: 600, fill: "#f1efe6" })).join("")}`;
  }).join("");

  const tw = Math.max(width(role.title, 42, 800), width(role.period, 30, 600));
  const pw = tw + 236;
  const px = c.plaque;
  const py = role.id === "intern" ? 60 : 26;
  const plaque = `<rect x="${px}" y="${py + 6}" width="${n(pw)}" height="112" rx="24" fill="${INK}" opacity=".22"/><rect x="${px}" y="${py}" width="${n(pw)}" height="112" rx="24" fill="#fbfaf3"/>
    ${cap(px + 18, py + 18, 116, 66, c.colour, text(role.level, 0, 11, 31, { wght: 800, anchor: "middle", fill: COLOURS[c.colour][2] }), { r: 14, depth: 10 })}
    ${text(role.title, px + 154, py + 52, 42, { wght: 800 })}${text(role.period, px + 154, py + 91, 30, { wght: 600, fill: "#385b4e" })}
    ${icon(ArrowUpRight, px + pw - 58, py + 36, 40, "#385b4e")}`;

  const scene = {
    "sde-3": `${cloud(900, 70, 0.8)}${cloud(1080, 130, 0.6, 0.7)}`,
    "sde-2": `${cloud(40, 230, 0.8, 0.7)}${chute(250, 350)}`,
    "sde-1": `${stars(26, 300, 40, 0.6)}${cloud(1010, 60, 0.8, 0.3)}`,
    intern: `${stars(60, h, 90)}<circle class="float" cx="1130" cy="330" r="56" fill="#eef3ff"/><circle class="float" cx="1112" cy="316" r="9" fill="#cdd8ee"/><circle class="float" cx="1146" cy="344" r="13" fill="#cdd8ee"/>`,
  }[role.id];
  const label = `${role.title}, ${role.period}. ${role.projects.map((p) => `${p.name}: ${HEADLINE[p.id].join(" ")}`).join(". ")}.`;
  return save(role.id, label, `${scene}${plaque}
    <polygon points="${poly(JAG)}" fill="${c.rock}"/><polygon points="${poly(DEEP)}" fill="${c.deep}"/>
    <rect x="${c.x}" y="${ground - 8}" width="${c.w}" height="${foot - ground + 8}" rx="12" fill="${c.rock}"/><rect x="${c.x}" y="${foot - 30}" width="${c.w}" height="30" fill="${c.rock}"/>
    <path d="${lip}z" fill="${c.lip}"/>${projects}`);
}
/** The little keycap from the site, parachuting to the next job. */
function chute(x, y) {
  return `<g class="bob"><path d="M${x - 84} ${y}a84 78 0 0 1 168 0q-14-14-28 0-14-14-28 0-14-14-28 0-14-14-28 0-14-14-28 0-14-14-28 0z" fill="#ff9aa8"/><path d="M${x - 28} ${y}a28 78 0 0 1 56 0q-14-14-28 0-14-14-28 0z" fill="#fbfaf3"/><path d="M${x - 82} ${y}l60 70M${x + 82} ${y}l-60 70M${x - 28} ${y}l14 70M${x + 28} ${y}l-14 70" stroke="${INK}" stroke-width="3"/>${cap(x - 34, y + 66, 68, 58, "sun", text("A", 0, 14, 40, { wght: 800, anchor: "middle" }), { r: 13, depth: 9 })}</g>`;
}

/* ---------- Toolbox: a keyboard of logos ---------- */
const TOOLS = ["typescript", "go", "java", "python", "scala", "dart", "react", "redux", "mui", "node", "spring", "temporal", "flutter", "nx", "docker", "aws", "lambda", "dynamodb", "eventbridge", "cognito", "postgresql", "redis", "kafka", "flink", "kinesis", "websocket", "neovim", "git", "linux", "cypress"];
function toolbox() {
  const [pitch, size] = [116, 100];
  const left = (W - pitch * 10 + 16) / 2;
  const caps = TOOLS.map((t, i) => {
    const [x, y] = [left + (i % 10) * pitch, 158 + Math.floor(i / 10) * 126];
    return `<g class="tap" style="animation-delay:${n((i % 10) * 0.09 + Math.floor(i / 10) * 0.16)}s">${cap(x, y, size, 88, "plain", logo(t, -28, -28, 56), { r: 18, depth: 13 })}</g>`;
  }).join("");
  return save("toolbox", "The toolbox: TypeScript, Go, Java, Python, Scala, Dart, React, Redux, Spring Boot, Temporal, Flutter, AWS, Postgres, Redis, Kafka, Flink and more.", `${stars(110, HEIGHT.toolbox, 200, 1, [left - 10, 40, left + 1164, 520])}${text("The toolbox, honestly.", left, 104, 68, { wght: 800, fill: "#fff" })}${caps}`);
}

/* ---------- Projects: small planets ---------- */
// Each drawing stands on (0, 0).
const PLANETS = [
  { repo: "NextJS-Hotel-Booking", name: "Hotel Booking", about: "An Airbnb-style booking site, server-rendered", ball: ["#ff9aa8", "#e27f90"],
    art: `<path d="M-46 4v-56h30V4zM16 4v-46h30V4z" fill="#ef8596"/><path d="M-22 4v-84h44V4z" fill="#fbfaf3"/><path d="M-27-86h54v9h-54z" fill="#cf6374"/><g class="windows" fill="#f9c846">${[-15, 4].flatMap((x) => [-68, -48].map((y) => `<rect x="${x}" y="${y}" width="11" height="13" rx="2"/>`)).join("")}<rect x="-37" y="-42" width="11" height="12" rx="2"/><rect x="-37" y="-22" width="11" height="12" rx="2"/><rect x="26" y="-32" width="11" height="12" rx="2"/></g><path d="M-8 4v-18a8 8 0 0 1 16 0V4z" fill="${INK}"/>` },
  { repo: "Discord-Clone", name: "Discord Clone", about: "Text, voice and video rooms over WebRTC", ball: ["#8b8ff0", "#6a6ed2"], ring: "#c9cbff",
    art: `<path d="M-40-84h80q14 0 14 14v40q0 14-14 14H4L-14 2v-18h-26q-14 0-14-14v-40q0-14 14-14z" fill="#fbfaf3"/><path d="M-32-46a32 30 0 0 1 64 0" fill="none" stroke="${INK}" stroke-width="7"/><rect x="-39" y="-50" width="15" height="24" rx="6" fill="#f28a3c"/><rect x="24" y="-50" width="15" height="24" rx="6" fill="#f28a3c"/><path d="M31-27q-2 11-20 11" fill="none" stroke="${INK}" stroke-width="4"/><g class="eyes" fill="${INK}"><circle cx="-9" cy="-42" r="4.500"/><circle cx="9" cy="-42" r="4.500"/></g>` },
  { repo: "Collaborator", name: "Collaborator", about: "A shared workspace with live documents", ball: ["#3fae83", "#2f8d6b"],
    art: `<rect x="-36" y="-88" width="72" height="92" rx="8" fill="#fbfaf3"/><path d="M-23-70h34M-23-54h46M-23-38h40M-23-22h24" stroke="#a9b9ae" stroke-width="6" stroke-linecap="round"/><g class="bob"><path d="M20-60l28 11-12 5-5 12z" fill="#f28a3c" stroke="#fff" stroke-width="3" stroke-linejoin="round"/></g><g class="nod"><path d="M-52-34l28 11-12 5-5 12z" fill="#3a8fd0" stroke="#fff" stroke-width="3" stroke-linejoin="round"/></g>` },
  { repo: "Web-Shop", name: "Web Shop", about: "A storefront with its own admin and CMS", ball: ["#f9c846", "#dfab2a"],
    art: `<path d="M-46 4v-54h92V4z" fill="#fbfaf3"/><path d="M-37-40h40v28h-40z" fill="#6cb8ea"/><path d="M12-40h24V4H12z" fill="#1f6b50"/><path d="M-52-78H52l6 28H-58z" fill="#c23b3b"/><path d="M-31-78h20l-2 28h-22zM10-78h20l5 28H12z" fill="#fbfaf3"/>` },
  { repo: "NextJS-Music", name: "Music Player", about: "A Spotify-style player with its own library", ball: ["#f28a3c", "#d3702a"], ring: "#ffd3a8",
    art: `<path d="M-40-20h80V4h-80z" fill="#7a4a2a"/><ellipse cx="0" cy="-22" rx="36" ry="9" fill="${INK}"/><ellipse cx="0" cy="-22" rx="11" ry="3" fill="#ff9aa8"/><path d="M24-24q12-22-6-34" fill="none" stroke="#c9951b" stroke-width="7"/><path class="sway" d="M22-54q-28 2-56-22 2-20 30-26 22 14 26 48z" fill="#f9c846"/>` },
  { repo: "ECommerce-Mobile", name: "E-Commerce App", about: "A Material Design shop in Jetpack Compose", ball: ["#6cb8ea", "#4b98cc"],
    art: `<rect x="-28" y="-96" width="56" height="100" rx="11" fill="${INK}"/><rect x="-22" y="-88" width="44" height="80" rx="5" fill="#fbfaf3"/><path d="M-15-54h30l4 32h-38z" fill="#ff9aa8"/><path d="M-8-50v-7a8 8 0 0 1 16 0v7" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>` },
  { repo: "JetNewsApp", name: "News App", about: "A vintage newspaper for your phone", ball: ["#cfc7b4", "#aca48f"],
    art: `<path d="M38-60h14V-6q0 10-10 10t-10-10z" fill="#d6cfbd"/><path d="M-46-84h84V4h-72q-12 0-12-12z" fill="#fbfaf3"/>${text("NEWS", -4, -60, 25, { wght: 800, anchor: "middle" })}<path d="M-36-50h28v26h-28z" fill="#3a8fd0"/><path d="M0-46h28M0-36h28M0-26h20M-36-14h64" stroke="#a9b9ae" stroke-width="5" stroke-linecap="round"/>` },
  { repo: "JetMusic", name: "JetMusic", about: "A native music player in Jetpack Compose", ball: ["#b06fb0", "#8f5391"],
    art: `<rect x="-52" y="-66" width="104" height="70" rx="10" fill="#1f6b50"/><rect x="-43" y="-58" width="86" height="42" rx="6" fill="#fbfaf3"/><rect x="-32" y="-47" width="64" height="24" rx="12" fill="${INK}"/>${[-19, 19].map((x) => `<g transform="translate(${x} -35)"><g class="wheel"><circle r="9" fill="#f9c846"/><path d="M0-8V8M-8 0H8" stroke="${INK}" stroke-width="3"/></g></g>`).join("")}<path d="M-28 4l6-14h44l6 14z" fill="#114534"/>` },
];
const STAR = "M0-13l4 8.500 9.300 1.200-6.900 6.400 1.800 9.200L0 7.800l-8.200 4.500 1.800-9.200-6.900-6.400L-4-4.500z";
function projects() {
  save("projects", "Side projects, in orbit", `${stars(26, 150, 700, 1, [40, 30, 1000, 140])}${text("Side projects, in orbit.", 68, 104, 68, { wght: 800, fill: "#fff" })}${text("all repos", 1132, 100, 34, { wght: 700, fill: "#ffd866", anchor: "end" })}${icon(ArrowUpRight, 1144, 70, 40, "#ffd866")}`);
  const w = W / 4;
  PLANETS.forEach(({ repo, name, about, ball, ring, art }, i) => {
    const r = stats.repos.get(repo);
    if (!r) throw new Error(`${repo} is not among the public repos any more`);
    const x = (i % 4) * w;
    const c = x + w / 2;
    const slice = i < 4 ? "planets1" : "planets2";
    const arc = (front) => (ring ? `<path d="M${c - 112} 176a112 24 0 0 ${front ? 0 : 1} 224 0" fill="none" stroke="${ring}" stroke-width="9" stroke-linecap="round" transform="rotate(-10 ${c} 176)"/>` : "");
    const lang = r.primaryLanguage;
    const meta = `${lang.name}${r.stargazerCount ? `   ${r.stargazerCount}` : ""}`;
    const mw = width(lang.name, 28, 600) + (r.stargazerCount ? 62 + width(String(r.stargazerCount), 28, 600) : 0) + 26;
    const mx = c - mw / 2;
    const starX = mx + 26 + width(lang.name, 28, 600) + 34;
    save(`repo-${repo.toLowerCase()}`, `${name}. ${about}. ${meta.trim()}${r.stargazerCount ? " stars" : ""}`, `${stars(16, HEIGHT[slice], 900 + i * 31, 0.9, [0, 236, W, 330]).replace(/cx="(\d+)"/g, (_, v) => `cx="${Math.round(x + (Number(v) / W) * w)}"`)}
      <g class="float" style="animation-delay:-${n(i * 1.3)}s">${arc(false)}<circle cx="${c}" cy="176" r="70" fill="${ball[0]}"/><path d="M${c + 40} 119a70 70 0 1 1-98 97 82 82 0 0 0 98-97z" fill="${ball[1]}"/><circle cx="${c - 30}" cy="164" r="11" fill="${ball[1]}"/><circle cx="${c + 6}" cy="194" r="7" fill="${ball[1]}"/>${arc(true)}<g transform="translate(${c} 112)">${art}</g></g>
      ${text(name, c, 282, 38, { wght: 750, anchor: "middle", fill: "#fff" })}<circle cx="${n(mx + 8)}" cy="308" r="8" fill="${lang.color}"/>${text(lang.name, mx + 26, 318, 28, { wght: 600, fill: "#cdd8ee" })}${r.stargazerCount ? `<path transform="translate(${n(starX)} 309)" d="${STAR}" fill="#f9c846"/>${text(String(r.stargazerCount), starX + 20, 318, 28, { wght: 600, fill: "#cdd8ee" })}` : ""}`, { x, w, slice });
  });
}

/* ---------- Stats: a year of commits, as a city ---------- */
const num = (v) => v.toLocaleString("en-US");
function city() {
  const [left, wide, ground] = [60, 1160, 420];
  const lot = (wide - 40) / stats.weeks.length;
  const max = Math.max(...stats.weeks.map((w) => w.reduce((a, d) => a + d, 0)));
  const WALLS = ["#6d7fc4", "#5466ab", "#8576bd", "#4a5c9e"];
  const tower = (week, i) => {
    const count = week.reduce((a, d) => a + d, 0);
    const x = left + 20 + i * lot;
    if (!count) return `<circle cx="${n(x + lot / 2)}" cy="${ground - 17}" r="8" fill="#5fa24f"/><path d="M${n(x + lot / 2)} ${ground}v-12" stroke="#7a4a2a" stroke-width="3"/>`;
    const h = 34 + Math.sqrt(count / max) * 186;
    const top = ground - h;
    const lit = week.filter(Boolean).length;
    const panes = Array.from({ length: 7 }, (_, d) => d).filter((d) => d < lit || h > 90).map((d) => `<rect x="${n(x + 4 + (d % 2) * 7)}" y="${n(top + 7 + Math.floor(d / 2) * Math.min(17, (h - 8) / 4))}" width="4.500" height="${h > 60 ? 7 : 4}" fill="${d < lit ? "#ffd866" : "#34457f"}"/>`).join("");
    const mast = count === max ? `<path d="M${n(x + lot / 2)} ${n(top)}v-26" stroke="#cdd8ee" stroke-width="3"/><circle class="blink" cx="${n(x + lot / 2)}" cy="${n(top - 28)}" r="5" fill="#ff7a85"/>` : "";
    return `${mast}<path d="M${n(x)} ${ground}V${n(top)}h${n(lot - 2)}V${ground}z" fill="${WALLS[Math.floor(scatter(i + 7) * 4)]}"/>${panes}`;
  };
  const foot = ground + 176;
  const poly = (pts) => pts.map(([x, y]) => `${n(left + x * wide)},${n(foot - 1 + y * 66)}`).join(" ");
  const facts = [
    [num(stats.ever), `contributions since ${stats.since}`],
    [String(stats.longest), "days, longest streak"],
    [String(stats.current), stats.current === 1 ? "day, current streak" : "days, current streak"],
    [String(stats.prs), "public pull requests"],
    [String(stats.stars), "stars earned"],
  ];
  const col = wide / facts.length;
  let lip = `M${left} ${ground + 12}v-12q0-8 12-8h${wide - 24}q12 0 12 8v14`;
  for (let i = 24; i > 0; i--) lip += `q${n(-wide / 48)} 22 ${n(-wide / 24)} 0`;

  // Keys as wide as each language's share.
  const NAMES = { "Jupyter Notebook": "Jupyter" };
  const shown = stats.languages.reduce((a, l) => a + l.share, 0);
  const [gap, small] = [12, 118];
  const room = wide - gap * (stats.languages.length - 1) - small * stats.languages.length;
  let kx = left;
  const keys = stats.languages.map(({ name, share }, i) => {
    const w = small + (room * share) / shown;
    const colour = ["sky", "sun", "plain", "rose", "leaf", "plain"][i];
    const fill = COLOURS[colour][2];
    const label = NAMES[name] ?? name;
    const size = Math.min(32, (32 * (w - 26)) / width(label, 32, 750));
    const k = cap(kx, 676, w, 88, colour, `${text(label, 0, -3, size, { wght: 750, anchor: "middle", fill })}${text(`${Math.round(share * 100)}%`, 0, 29, 27, { wght: 650, anchor: "middle", fill })}`, { r: 16, depth: 12 });
    kx += w + gap;
    return `<g class="tap" style="animation-delay:${n(i * 0.14 + 1)}s">${k}</g>`;
  }).join("");

  return save("city", `${num(stats.year)} contributions in the last year, drawn as a city. ${facts.map((f) => f.join(" ")).join(", ")}. Top languages: ${stats.languages.map((l) => l.name).join(", ")}.`, `
    ${stars(70, 330, 1300, 1, [40, 20, 1180, 136])}
    ${text(`${num(stats.year)} contributions in a year.`, 68, 84, 68, { wght: 800, fill: "#fff" })}
    ${text("A building for every week, a lit window for every active day.", 70, 130, 32, { wght: 600, fill: "#cdd8ee" })}
    <polygon points="${poly(JAG)}" fill="#1d2a55"/><polygon points="${poly(DEEP)}" fill="#141e40"/>
    <rect x="${left}" y="${ground - 6}" width="${wide}" height="${foot - ground + 6}" rx="10" fill="#1d2a55"/><rect x="${left}" y="${foot - 30}" width="${wide}" height="30" fill="#1d2a55"/>
    ${stats.weeks.map(tower).join("")}<path d="${lip}z" fill="#3fae83"/>
    ${facts.map(([big, label], i) => `${text(big, left + 26 + i * col, ground + 96, 62, { wght: 800, fill: "#fff" })}${balance(label, col - 40, 27, 600).map((l, j) => text(l, left + 26 + i * col, ground + 130 + j * 30, 27, { wght: 600, fill: "#cdd8ee" })).join("")}`).join("")}
    ${keys}`);
}

/* ---------- Sunrise ---------- */
function footer() {
  const h = HEIGHT.footer;
  const ridge = (base, height, a, b) => {
    let d = `M0 ${h}`;
    for (let x = 0; x <= W; x += 20) d += `L${x} ${n(base - height * (0.6 * Math.sin(x / a + b) + 0.4 * Math.sin(x / (a * 0.43) + b * 3)))}`;
    return `${d}L${W} ${h}Z`;
  };
  const y = 452;
  const parts = [["t", "Built with too much"], ["heart"], ["t", "for tech and coffee"], ["cup"], ["t", "in Bengaluru"]];
  const size = 38;
  const gap = 14;
  const widths = parts.map(([k, s]) => (k === "t" ? width(s, size, 650) : 42));
  let x = (W - widths.reduce((a, w) => a + w + gap, -gap)) / 2;
  const line = parts.map(([k, s], i) => {
    const at = x;
    x += widths[i] + gap;
    if (k === "t") return text(s, at, y, size, { wght: 650, fill: "#fff" });
    if (k === "heart") return `<g transform="translate(${n(at)} ${y - 33})"><path class="heart" d="M21 38C8 28 1 20 1 12 1 5 6 1 12 1c4 0 7 2 9 6 2-4 5-6 9-6 6 0 11 4 11 11 0 8-7 16-20 26z" fill="#ff7a85"/></g>`;
    return `<g transform="translate(${n(at)} ${y - 34})" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15h26v13a9 9 0 0 1-9 9h-8a9 9 0 0 1-9-9zM30 18h3a6 6 0 0 1 0 13h-3M11 3v5M18 3v5M25 3v5"/></g>`;
  }).join("");
  return save("footer", "Sunrise over the hills. Got something that needs building? Say hello. Built with too much love for tech and coffee in Bengaluru.", `
    ${stars(16, 44, 500, 0.5)}<circle class="sun" cx="640" cy="262" r="96" fill="#fff1b0"/>
    <path d="${ridge(290, 46, 170, 1)}" fill="#efbb6e"/><path d="${ridge(336, 30, 130, 2.4)}" fill="#a5b878"/><path d="${ridge(392, 20, 160, 4)}" fill="#2c7355"/>
    ${text("Got something that needs building?", W / 2, 112, 62, { wght: 800, anchor: "middle", fill: "#fff" })}${line}`, { round: "bottom" });
}

mkdirSync(join(out, "world"), { recursive: true });
hero();
dock();
for (const role of ROLES) island(role);
projects();
toolbox();
city();
footer();

/* ---------- The README itself ---------- */
const img = (name, alt, w = "100%") => `<img src="world/${name}.svg" width="${w}" align="top" alt="${alt}">`;
const link = (href, body) => `<a href="${href}">${body}</a>`;
const HREF = { portfolio: SITE, career: `${SITE}#career`, resume: SITE + LINKS.resume.replace("./", ""), linkedin: LINKS.linkedin, contact: `${SITE}#contact` };
const rows = [
  link(SITE, img("hero", "Namaste, I'm Asish. Senior Software Engineer who ships.")),
  DOCK.map(([id, label]) => link(HREF[id], img(`key-${id}`, label, "20%"))).join(""),
  ...ROLES.map((r) => link(`${SITE}#${r.id}`, img(r.id, `${r.title}, ${r.period}`))),
  link(`https://github.com/${USER}?tab=repositories`, img("projects", "Side projects, in orbit")),
  PLANETS.map((p) => link(`https://github.com/${USER}/${p.repo}`, img(`repo-${p.repo.toLowerCase()}`, `${p.name}: ${p.about}`, "25%"))).join(""),
  link(`${SITE}#toolbox`, img("toolbox", "The toolbox, honestly.")),
  link(`https://github.com/${USER}`, img("city", `${num(stats.year)} contributions in the last year, drawn as a city`)),
  link(`${SITE}#contact`, img("footer", "Got something that needs building? Say hello.")),
];
writeFileSync(join(out, "README.md"), `<!-- One picture, cut into links. No spaces between the slices, or the sky shows seams.
     Redrawn every day by scripts/profile.mjs in github.com/asish918/portfolio, so edit it there. -->
<p align="center">${rows.join("")}</p>

<details>
<summary><b>cat README.txt</b> (the same thing, in plain text)</summary>
<br>

${ROLES.map((r) => `**${r.title}** · ${r.period}\n\n${r.projects.map((p) => `- **${p.name}:** ${p.result}`).join("\n")}`).join("\n\n")}

**Side projects**

${PLANETS.map((p) => `- **[${p.name}](https://github.com/${USER}/${p.repo}):** ${p.about}`).join("\n")}

**On GitHub**

${num(stats.year)} contributions in the last year and ${num(stats.ever)} since ${stats.since}. Longest streak: ${stats.longest} days. Mostly ${stats.languages.slice(0, 3).map((l) => l.name).join(", ")}.

[Portfolio](${SITE}) · [Resume](${HREF.resume}) · [LinkedIn](${LINKS.linkedin}) · [Say hello](${HREF.contact})

</details>
`);
console.log("Wrote README.md and world/ to", out);
