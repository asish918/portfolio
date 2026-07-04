---
name: Portfolio — Asish Mahapatra
description: A loud, hand-crafted engineer portfolio on a midnight-dev-room stage, lit by electric indigo and anchored by a real working terminal in an animated laptop.
colors:
  bg: "oklch(0.16 0.012 272)"
  bg-deep: "oklch(0.12 0.01 272)"
  surface: "oklch(0.21 0.016 272)"
  surface-2: "oklch(0.26 0.02 272)"
  surface-hi: "oklch(0.32 0.024 272)"
  ink: "oklch(0.96 0.01 275)"
  muted: "oklch(0.74 0.022 272)"
  faint: "oklch(0.58 0.026 272)"
  primary: "oklch(0.72 0.16 272)"
  primary-strong: "oklch(0.64 0.18 270)"
  primary-dim: "oklch(0.52 0.13 272)"
  on-primary: "oklch(0.18 0.06 272)"
  accent: "oklch(0.78 0.16 62)"
  accent-strong: "oklch(0.7 0.17 55)"
  on-accent: "oklch(0.18 0.04 60)"
  pop: "oklch(0.68 0.24 355)"
  line: "oklch(0.32 0.02 272)"
  line-strong: "oklch(0.42 0.03 272)"
typography:
  display:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "clamp(2.8rem, 2rem + 3.6vw, 5.2rem)"
    fontWeight: 800
    lineHeight: 1.04
    letterSpacing: "-0.045em"
  headline:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "clamp(2.1rem, 1.7rem + 2vw, 3.4rem)"
    fontWeight: 800
    lineHeight: 1.04
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "clamp(1.6rem, 1.4rem + 1vw, 2.4rem)"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  body:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "clamp(1rem, 0.95rem + 0.25vw, 1.15rem)"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0.01em"
  label:
    fontFamily: "JetBrains Mono, ui-monospace, SF Mono, monospace"
    fontSize: "clamp(0.83rem, 0.79rem + 0.2vw, 0.94rem)"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.02em"
rounded:
  sm: "0.5rem"
  md: "0.875rem"
  lg: "1.4rem"
  pill: "999px"
spacing:
  "2xs": "0.375rem"
  xs: "0.625rem"
  sm: "1rem"
  md: "1.6rem"
  lg: "2.6rem"
  xl: "4.2rem"
  "2xl": "6.8rem"
  "3xl": "10rem"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.85rem 1.25rem"
  button-primary-hover:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
  button-accent:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.85rem 1.25rem"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.85rem 1.25rem"
  chip:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.muted}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.3rem 0.7rem"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "1.5rem 1.6rem"
  nav-link:
    backgroundColor: "transparent"
    textColor: "{colors.muted}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.55rem 0.8rem"
  terminal-input:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
---

# Design System: Portfolio — Asish Mahapatra

## 1. Overview

**Creative North Star: "The Midnight Dev Room"**

This is a portfolio that behaves like the machine it was built on: a near-black workstation at 1 a.m., lit by the electric indigo glow of a screen that's clearly _on_. The whole surface is a stage for one object — an animated laptop that opens on load to reveal a real, working terminal you can type into. Everything else (the timeline, the about facts, the contact block) is the story a recruiter reads by scrolling, while the terminal is the story a curious visitor _plays_. The register is dev-brand, not agency-brand: the lineage runs Linear-precise, Vercel-confident, Raycast-playful, and the craft — the performance, the accessibility floor, the hand-built terminal — is itself the argument.

The palette is committed, not decorated. A single loud electric indigo-blue / periwinkle (`oklch(0.72 0.16 272)`) carries the surface: it's the brand mark, the CTA, the terminal prompt, the timeline spine, the focus ring, the ambient bloom behind the laptop. A warm amber (`oklch(0.78 0.16 62)`) pulled across the wheel handles secondary emphasis (periods, second dot, hover glows) — and the amber-against-indigo tension is now a near-complementary split, which gives the secondary voice more bite. A hot magenta (`oklch(0.68 0.24 355)`) shows up exactly once, on a sticker, as an easter-egg pop. The type is a two-voice system: Bricolage Grotesque for display and body (an opinionated, slightly mechanical grotesque, deliberately _not_ Inter/DM Sans), and JetBrains Mono for everything that is genuinely technical — the terminal, prompts, chips, labels, eyebrows, nav. The mono is earned: there is a real terminal on the page, so it never reads as costume.

This system explicitly rejects the generic template portfolio: the Wix/builder look, the cookie-cutter identical card grid, the hero-metric block, the SaaS-cream background, gradient text used as decoration, and the resume-pasted-into-a-webpage. If a visitor's first instinct is "which builder made this?" instead of "how was this made?", the system has failed. Loud is the point — but every loud choice is deliberate: motion is choreographed (the laptop opens, the terminal boots, the timeline spine fills on scroll), never a uniform fade-on-scroll reflex.

**Key Characteristics:**

- **Committed electric indigo on near-black.** One saturated periwinkle-indigo owns 30–60% of the surface against a faintly indigo-tinted near-black ground. No neutral hedging.
- **Two-voice type, earned mono.** Bricolage Grotesque (display/body) + JetBrains Mono (terminal, labels, chips, nav) — mono licensed by a real terminal.
- **Choreographed, gated motion.** Animated laptop open, terminal boot, scroll-driven timeline spine fill; every animation has a `prefers-reduced-motion` fallback and content is visible by default.
- **Delight as an on-ramp, never a gate.** The terminal invites typing; nav, scroll, and links reach every section in parallel.
- **Craft-as-pitch.** WCAG AA floor, semantic z-index scale, metric-matched font fallbacks, progressive enhancement — the code quality is the argument.

## 2. Colors

A committed electric indigo-blue brand on an indigo-tinted near-black ground, with a warm amber second voice (a near-complementary split against the indigo) and a single hot-magenta pop reserved for one easter-egg moment.

### Primary

- **Electric Indigo** (`oklch(0.72 0.16 272)`, `--primary`): the loud periwinkle-indigo that carries the surface — primary CTA fill, terminal prompt and cursor, nav brand `~/`, timeline spine, focus ring, selection background, ambient bloom behind the laptop. This is the voice. Pitched bright (L 0.72) so it doubles as readable text on the dark ground (7.5:1) _and_ takes dark ink on its fill.
- **Indigo Strong** (`oklch(0.64 0.18 270)`, `--primary-strong`): a deeper, more saturated step for pressed/active brand states.
- **Indigo Dim** (`oklch(0.52 0.13 272)`, `--primary-dim`): the muted brand step used for hover borders on cards and buttons — brand presence without shouting.
- **On-Primary** (`oklch(0.18 0.06 272)`, `--on-primary`): near-black indigo-tinted ink placed _on_ indigo fills (primary button text), at 7.3:1. The dark-on-indigo pairing is what keeps the CTA readable.

### Secondary

- **Warm Amber** (`oklch(0.78 0.16 62)`, `--accent`): the second voice, sitting near-complementary to the indigo — timeline periods, ghost-button hover glow, the second terminal traffic-light dot, `@host` in the prompt, one sticker. The amber/indigo opposition gives the accent more spark than it had against the old green.
- **Amber Strong** (`oklch(0.7 0.17 55)`, `--accent-strong`): deeper amber for pressed accent states.
- **On-Accent** (`oklch(0.18 0.04 60)`, `--on-accent`): near-black ink on amber fills.

### Tertiary

- **Hot Magenta** (`oklch(0.68 0.24 355)`, `--pop`): the rare third pop. Used exactly once — the `↯` sticker floating off the laptop. Its scarcity is the point; it never appears in the running UI.

### Neutral

- **Ground** (`oklch(0.16 0.012 272)`, `--bg`): the dominant near-black body surface, with a faint indigo tint toward the brand hue (chroma 0.012), never a neutral gray. **Deep Ground** (`oklch(0.12 0.01 272)`, `--bg-deep`) backs the terminal screen and the scrolled-nav glass.
- **Surface ramp** (`--surface` `oklch(0.21 0.016 272)` → `--surface-2` `oklch(0.26 0.02 272)` → `--surface-hi` `oklch(0.32 0.024 272)`): stepped elevated panels — cards, chips, icon tiles, stickers — each step lifting slightly and gaining chroma toward the brand.
- **Ink** (`oklch(0.96 0.01 275)`, `--ink`): primary text; near-white with a whisper of indigo. Clears 4.5:1 on every surface (17:1 on the ground).
- **Muted** (`oklch(0.74 0.022 272)`, `--muted`): secondary prose, ledes, company names — contrast-verified body-safe on the ground (8:1).
- **Faint** (`oklch(0.58 0.026 272)`, `--faint`): metadata, hints, placeholders, footer. Reserve for short strings and large/decorative text, not long body copy.
- **Lines** (`--line` `oklch(0.32 0.02 272)`, `--line-strong` `oklch(0.42 0.03 272)`): hairline borders and dividers; the strong step marks interactive edges (buttons, toggles, timeline nodes).

### Named Rules

**The Committed Indigo Rule.** Electric indigo is not a ≤10% accent. It carries 30–60% of the surface — CTA, terminal, spine, focus, bloom, selection. Never hedge it with a safe neutral frame "to be safe."

**The One-Magenta Rule.** Hot magenta (`--pop`) appears exactly once, on the easter-egg sticker. It is forbidden in buttons, links, text, and any running UI. Scarcity is the whole effect.

**The Contrast Floor Rule.** Body text ≥4.5:1, large/display ≥3:1, placeholders ≥4.5:1 — verified against the actual surface, not eyeballed. `--faint` is for short strings only; long body copy uses `--muted` or `--ink`.

## 3. Typography

**Display Font:** Bricolage Grotesque (with system-ui, sans-serif fallback), variable optical size 12–96, weights 400–800
**Body Font:** Bricolage Grotesque (same family, weight 400)
**Label/Mono Font:** JetBrains Mono (with ui-monospace, SF Mono, monospace fallback), weights 400–700

**Character:** A deliberate two-voice system on a contrast axis. Bricolage Grotesque is an opinionated, slightly mechanical grotesque that carries confidence in the headings and stays readable in prose — chosen precisely because it is _not_ the Inter/DM-Sans reflex. JetBrains Mono is the voice of the machine: the terminal, prompts, chips, eyebrows, nav links, periods, footer. The mono is earned by a real, interactive terminal on the page; it is never worn as decorative "developer" costume. Metric-matched `@font-face` fallbacks (Arial for display, Menlo/Consolas for mono) minimize layout shift before the webfonts load.

### Hierarchy

- **Display** (Bricolage 800, `clamp(2.8rem, 2rem + 3.6vw, 5.2rem)`, line-height 1.04, letter-spacing −0.045em): hero name and the contact headline. `text-wrap: balance`; clamp max stays under the 6rem ceiling.
- **Headline** (Bricolage 800, `clamp(2.1rem, 1.7rem + 2vw, 3.4rem)`, letter-spacing −0.03em): section titles (`.section-title`), capped at 18ch.
- **Title** (Bricolage 800, `clamp(1.6rem, 1.4rem + 1vw, 2.4rem)`): timeline role headings (`.tl-card__role`).
- **Body** (Bricolage 400, `clamp(1rem, 0.95rem + 0.25vw, 1.15rem)`, line-height 1.6, letter-spacing 0.01em): prose and ledes. Capped 60–65ch; ledes at 52–62ch. The extra line-height suits light type on a dark ground.
- **Label / Mono** (JetBrains Mono 600, `clamp(0.83rem, 0.79rem + 0.2vw, 0.94rem)`, letter-spacing 0.02em): terminal text, prompts, eyebrows, chips, nav links, buttons, periods, footer. Short strings only — never all-caps body copy.

### Named Rules

**The Earned Mono Rule.** JetBrains Mono is used only where there is genuine technical substance — the terminal, prompts, commands, and technical labels/chips/nav. It is never decorative shorthand for "developer." The real terminal is what licenses the mono voice.

**The Command-Voice Eyebrow Rule.** Section eyebrows are not the generic tiny-uppercase tracked kicker. They are lowercase mono command strings (`whoami`, `git log --career`, `./say-hi.sh`) with a leading dash — a deliberate, named brand system, not AI scaffolding. Keep them lowercase and shell-shaped; never convert them to all-caps tracked labels.

## 4. Elevation

A layered dark-UI system: depth is built from a light inset bloom stacked over a deep drop shadow, so panels read as lit-from-within against the near-black ground rather than casting hard shadows. Depth is disciplined — flat hairline-bordered surfaces at rest, elevation on interaction, and the heaviest depth reserved for the laptop/terminal centerpiece and the timeline nodes it anchors.

### Shadow Vocabulary

- **Elev 1** (`0 1px 0 oklch(1 0 0 / 0.04) inset, 0 2px 8px oklch(0 0 0 / 0.4)`, `--elev-1`): resting cards, chips, buttons, social tiles.
- **Elev 2** (`0 1px 0 oklch(1 0 0 / 0.05) inset, 0 8px 24px oklch(0 0 0 / 0.5)`, `--elev-2`): hover lift, primary button default, timeline nodes, stickers.
- **Elev 3** (`0 1px 0 oklch(1 0 0 / 0.06) inset, 0 18px 50px oklch(0 0 0 / 0.6)`, `--elev-3`): the laptop bezel and card-hover peak — the focal moments.
- **Brand glow** (`--glow-primary` `oklch(0.72 0.16 272 / 0.4)`, `--glow-accent` `oklch(0.78 0.16 62 / 0.3)`): additive colored bloom stacked onto Elev 2/3 for the laptop, primary/accent button hover, and the timeline spine. Not a shadow — a light source. (Indigo is perceptually darker than the old lime, so the glow alpha steps up to 0.4 to keep the bloom readable.)

### Named Rules

**The Focal Depth Rule.** Elevation earns its place around the centerpiece (Elev 3 + brand glow on the laptop) and interactive states. Don't blanket every card and section with the same shadow out of habit — that's the visual-noise-for-its-own-sake failure. Rest is flat + hairline border; state and focus bring the lift.

**The Lit-From-Within Rule.** Every elevation pairs an inset light bloom with a deep drop shadow. A dark panel with only a black drop shadow reads as a 2014 app; the 1px inset highlight is what makes it feel like a lit screen.

## 5. Components

### Buttons

Pill-shaped, mono-labeled, tactile. Every button lifts on hover and presses on active.

- **Shape:** fully pill (`--radius-pill`, 999px), `0.85rem 1.25rem` padding, JetBrains Mono 600, inline icon at 1.15em.
- **Primary** (`.btn--primary`): electric-indigo fill (`--primary`), near-black text (`--on-primary`), transparent border, Elev 2. Hover peaks to Elev 3 plus a `0 10px 40px` indigo glow.
- **Accent** (`.btn--accent`): warm-amber fill (`--accent`), near-black text (`--on-accent`); hover adds the amber glow.
- **Ghost** (`.btn--ghost`): transparent fill, `--line-strong` border, ink text — the secondary CTA.
- **Base / states:** default (non-modifier) buttons use `--surface-2` fill with a `--line-strong` border. Hover: `translateY(-2px)` + Elev 2 + `--primary-dim` border. Active: `translateY(0) scale(0.98)`. Transitions run on `--ease-out-quart` at `--dur-fast`/`--dur-mid`.

### Chips

- **Style:** pill (`--radius-pill`), `--surface` background, `--line` border, `--muted` mono text, `0.3rem 0.7rem` padding. Leading icon (when present) is electric-indigo at 1em. Used for the tech-stack list.
- **State:** static/display only — these are tags, not interactive filters.

### Cards / Containers

- **Corner Style:** timeline cards use `--radius-lg` (1.4rem); fact and social tiles use `--radius` (0.875rem).
- **Background:** `--surface`, with icon tiles stepping up to `--surface-2` (or an indigo-mixed tint for the about facts).
- **Shadow Strategy:** rest at Elev 1; hover lifts to Elev 2 (fact/social) or Elev 3 (timeline card) — see Elevation.
- **Border:** 1px `--line` at rest, shifting to `--primary-dim` on hover.
- **Internal Padding:** `1.5rem 1.6rem` (timeline), `~1.1rem 1.25rem` (fact/social).
- **Motion signature:** timeline and social cards lift on hover (`translateY(-4px)`); about facts slide sideways (`translateX(6px)`) — a small deliberate variation, not one uniform reflex.

### Inputs / Fields

- **Terminal input** (`.terminal__input`): the primary interactive field. Transparent background, no border, ink text, JetBrains Mono, `caret-color: var(--primary)`. It sits inline after a colored shell prompt (`asish@portfolio ❯`) with indigo user, amber `@host`, indigo arrow. Placeholder is `--faint`. Focus is handled on the terminal _screen_ (an inset `2px` indigo ring), not the bare input.
- **General focus:** every focusable element gets `outline: 2px solid var(--focus-ring)` at `3px` offset — the electric-indigo ring is the single global focus treatment.

### Navigation

- **Style:** fixed top bar, transparent at rest; on scroll (`[data-scrolled]`) it becomes `--bg-deep` glass with `backdrop-filter: blur(14px) saturate(1.3)` and a `--line` bottom border.
- **Brand:** mono `~/asish` with a blinking indigo block caret — a live shell prompt as the logo.
- **Links:** mono, `--muted`, pill hit-area; hover fills `--surface` with a `--line` border; active section gets an indigo-tinted background + border (`color-mix` 12%/30% of `--primary`) driven by scroll-spy.
- **Mobile:** below 820px the links collapse into a hamburger toggle (`--surface`, `--radius`) that reveals a blurred glass drawer of large mono links plus a full-width primary CTA.

### The Terminal (Signature Component)

The centerpiece and the reason the whole system exists. A monospace terminal embedded in the screen of a CSS-3D animated laptop.

- **Laptop:** a `transform-style: preserve-3d` assembly — bezel (gradient dark panel, Elev 3 + inset highlight, camera dot), hinge, and a `rotateX(72deg)` deck (keyboard + trackpad). On load (JS-gated, reduced-motion-safe) the lid animates from `rotateX(-88deg)` to open over 1s on `--ease-out-expo`; the terminal fades in and a radial indigo `--glow-primary` bloom blurs up behind it.
- **Terminal chrome:** `--bg-deep` screen, rounded 0.55rem, traffic-light dots (red / amber `--accent` / indigo `--primary`), a mono title (`asish@portfolio: ~`), and a live status pill (`● live` in indigo). A faint `repeating-linear-gradient` scanline overlay with `mix-blend-mode: overlay` sells the CRT.
- **Screen:** scrollable mono log with typed output classes — `.tline__ok` (indigo), `.tline__accent` (amber), `.tline__err` (red-orange), muted boot lines, underlined amber links. A real prompt row with a blinking indigo block cursor accepts commands (`help`, `about`, …).
- **Delight-as-on-ramp:** the terminal is purely additive. Every destination it can reach (about, experience, contact, resume) is reachable by nav, scroll, and links; no visitor is forced to type. Commands that jump to a section trigger a brief indigo `section-flash`.

## 6. Do's and Don'ts

### Do:

- **Do** commit electric indigo (`--primary`) to 30–60% of the surface — CTA, terminal, spine, focus, bloom (the Committed Indigo Rule). Loud with intent.
- **Do** keep JetBrains Mono tied to genuine technical substance — terminal, prompts, labels, chips, nav (the Earned Mono Rule).
- **Do** write eyebrows as lowercase mono command strings (`whoami`, `git log --career`, `./say-hi.sh`) — the deliberate Command-Voice system, never a generic tracked kicker.
- **Do** pair every elevation with a `1px` inset light bloom over the deep drop shadow (the Lit-From-Within Rule), and reserve Elev 3 + glow for the laptop and interactive peaks (the Focal Depth Rule).
- **Do** choreograph motion — laptop open, terminal boot, scroll-driven spine fill — and ship a `prefers-reduced-motion` fallback for every animation, with content visible by default (`.reveal` starts opaque; only `.js` hides it).
- **Do** keep the terminal an on-ramp: nav, scroll, and links must reach every section in parallel; no recruiter is ever forced to type a command.
- **Do** verify contrast to the WCAG AA floor (4.5:1 body, 3:1 large) and use `--faint` for short strings only; long prose uses `--muted` or `--ink`.
- **Do** respect the semantic z-index scale (`--z-base` → `--z-timeline` → `--z-sticky` → `--z-nav` → `--z-menu` → `--z-tooltip` → `--z-overlay`); never invent arbitrary values like 999.

### Don't:

- **Don't** ship anything that reads as a generic template / Wix-builder portfolio, or that makes a visitor ask "which builder made this?" instead of "how was this made?"
- **Don't** use the AI/template tells: cookie-cutter identical card grids, hero-metric blocks, SaaS-cream backgrounds, gradient _text_ as decoration, tiny uppercase tracked eyebrows over every section, or decorative 01/02/03 numbered scaffolding.
- **Don't** make it corporate or boring: a resume pasted into a webpage, a stiff formal tone, or an overly safe layout with no point of view.
- **Don't** let the terminal/laptop gimmick overshadow or gate the content — it is a delightful entry point, never a barrier.
- **Don't** add visual noise for its own sake: heavy uniform icon use, blanket elevation, or reflexive fade-on-scroll on every section. Each instance of motion, color, and depth must earn its place.
- **Don't** hedge the committed indigo with a safe neutral frame, and don't use `--faint` light-gray for body copy "for elegance" — that fails both the brief and the contrast floor.
- **Don't** spread the hot magenta (`--pop`) beyond its single easter-egg sticker (the One-Magenta Rule).
- **Don't** use `border-left`/`border-right` greater than 1px as a colored accent stripe on cards or callouts; use full hairline borders and hover tints as the existing cards do.
