<!-- SEED: re-run /impeccable document once there's code to capture the actual tokens and components. -->

---
name: Portfolio — Software Engineer
description: A loud, hand-crafted engineer portfolio with an interactive terminal centerpiece; the site is the work sample.
---

# Design System: Portfolio — Software Engineer

## 1. Overview

**Creative North Star: "The Playable Machine"**

This is a portfolio that behaves like a piece of software you _want_ to poke at, not a document you scroll past. The North Star is the interactive terminal embedded in an animated laptop: an object that invites the visitor to type, explore, and grin — while every conventional path (nav, scroll, links) still delivers the whole story to the recruiter who never touches a key. The system is loud with intent: a single saturated color carries the surface, motion is choreographed rather than scattered, and the type pairs an expressive display voice with a working mono that earns its hacker credibility because there is a _real_ terminal on the page.

The lineage is dev-brand, not agency-brand: the precision and speed of Linear, the motion-forward high-contrast confidence of Vercel, the playful power-user delight of Raycast. Craft is the argument — this audience (recruiters and technical hiring managers skimming on mobile) reads the site's own performance, accessibility, and polish as evidence. Personality is expressed through execution, never through decoration for its own sake: every loud choice is a deliberate craft decision.

This system explicitly rejects the generic template portfolio — the Wix/builder look, the cookie-cutter identical card grid, the hero-metric block, the SaaS-cream background, the resume-pasted-into-a-webpage. If a visitor's first instinct is "which builder made this?" instead of "how was this made?", the system has failed.

**Key Characteristics:**

- **Committed color:** one saturated brand color owns 30–60% of the surface. No hedging with neutrals at the edges.
- **Display + mono voice:** an expressive display face for headings; a working monospace for the terminal, code, and technical labels.
- **Choreographed motion:** an orchestrated page-load and scroll-driven sequences, anchored by the animated laptop/terminal reveal.
- **Delight as an on-ramp, never a gate:** the terminal invites; conventional navigation always reaches every section in parallel.
- **Craft-as-pitch:** WCAG AA floor, fast, responsive, hand-built — the code quality is part of the argument.

## 2. Colors

Committed strategy: a single saturated brand color carries the surface and defines the voice, backed by a decisive neutral ground and a working ink for text.

### Primary

- **[Brand accent — to be resolved during implementation]** (`[hex/oklch TBD]`): the one saturated color that carries 30–60% of the surface — hero, primary CTA, terminal accents, key interactive states. Anchor reference: a confident, high-energy hue in the dev-brand family (electric/phosphor/hot-signal range), _not_ a muted slate. Resolve the exact hue against a real reference during implementation; commit hard once chosen.

### Neutral

- **Ground** (`[TBD]`): the dominant surface. Given the terminal centerpiece and Vercel/Linear lineage, a decisive dark ground is the likely direction — but confirm against a written scene sentence at implementation rather than defaulting to "dark because dev tools look cool dark."
- **Ink** (`[TBD]`): primary text. Must hit ≥4.5:1 against the ground (≥3:1 for large/display). No light-gray-for-elegance body text.
- **Muted ink** (`[TBD]`): secondary text and metadata — still contrast-verified, never below 4.5:1 for body.

### Named Rules

**The Committed Color Rule.** One saturated brand color owns the surface. It is not an accent sprinkled at ≤10% — it carries 30–60% and defines the voice. Don't hedge it with a neutral frame "to be safe."

**The Contrast Floor Rule.** Body text ≥4.5:1, large/display text ≥3:1, placeholders ≥4.5:1 — verified, not eyeballed. This is the WCAG AA floor PRODUCT.md commits to, not a stretch goal.

## 3. Typography

**Display Font:** `[expressive display face — to be chosen at implementation]`
**Body Font:** `[body face — to be chosen at implementation]`
**Label/Mono Font:** `[working monospace — to be chosen at implementation]`

**Character:** Display + mono. The display face carries personality and confidence in the headings; the monospace is the voice of the terminal, code snippets, and technical labels — and it earns its place because there is a real, interactive terminal on the page (mono is never worn here as costume). Choose fonts against three physical brand-voice words during implementation; avoid the training-data reflex families and the editorial-serif lane.

### Hierarchy

- **Display** (`[weight/clamp TBD]`): hero headline and section openers. Fluid `clamp()`, ≥1.25 modular ratio, letter-spacing floor ≥ -0.04em, `text-wrap: balance`. Clamp max ≤ 6rem.
- **Headline** (`[TBD]`): section headings.
- **Title** (`[TBD]`): sub-section and card/project titles.
- **Body** (`[TBD]`): prose, capped at 65–75ch. Contrast-verified against the ground.
- **Label / Mono** (`[TBD]`): terminal text, code, technical metadata, and command hints. Monospace; short strings only — never all-caps body copy.

### Named Rules

**The Earned Mono Rule.** Monospace is used where there is genuine technical substance — the terminal, code, commands, technical labels — never as decorative shorthand for "developer." The real terminal is what licenses the mono voice.

## 4. Elevation

Motion energy is choreographed, which implies a layered system: depth exists and is used deliberately, especially to lift the animated laptop/terminal centerpiece above the page. Away from that focal moment, keep surfaces disciplined — depth should mark hierarchy and interactive state, not decorate every element. Exact shadow/tonal vocabulary to be resolved during implementation.

### Named Rules

**The Focal Depth Rule.** Elevation earns its place around the centerpiece and interactive states. Don't apply uniform elevation to every card and section out of habit — that's the visual-noise-for-its-own-sake failure PRODUCT.md warns against.

## 5. Components

<!-- Omitted in seed mode — no components exist yet. Re-run /impeccable document once there's code to capture real component tokens and the .impeccable/design.json sidecar. -->

## 6. Do's and Don'ts

### Do:

- **Do** commit to one saturated brand color carrying 30–60% of the surface (the Committed Color Rule). Loud with intent.
- **Do** pair an expressive display face with a working monospace, and keep mono tied to genuine technical substance (the Earned Mono Rule).
- **Do** choreograph motion — an orchestrated page-load and scroll-driven sequences anchored by the terminal/laptop reveal — with a `prefers-reduced-motion` alternative for every animation.
- **Do** keep delight an on-ramp: the terminal invites exploration, but conventional nav and scroll always reach every section (About, Experience, Projects, Contact) in parallel.
- **Do** verify color contrast to the WCAG AA floor (4.5:1 body, 3:1 large) and support full keyboard navigation. The craft is the pitch to a technical audience.
- **Do** make copy direct, specific, and personality-filled — respect the reader's time and intelligence.

### Don't:

- **Don't** ship anything that reads as a generic template / Wix-builder portfolio, or that makes a visitor ask "which builder made this?" instead of "how was this made?" (the primary anti-reference).
- **Don't** use the generic AI/template tells: cookie-cutter identical card grids, hero-metric blocks, SaaS-cream backgrounds, gradient text, tiny uppercase tracked eyebrows over every section, or decorative 01/02/03 numbered scaffolding.
- **Don't** make it corporate or boring: a resume pasted into a webpage, a stiff formal tone, or an overly safe layout with no point of view.
- **Don't** let the terminal/laptop gimmick overshadow or gate the content — it must be a delightful entry point, never a barrier. No recruiter should be forced to type a command to use the site.
- **Don't** add visual noise for its own sake: heavy uniform icon use, blanket elevation, and reflexive fade-on-scroll on every section. Each instance of motion, color, and depth must earn its place.
- **Don't** hedge the committed color with a safe neutral frame, and don't use light-gray body text "for elegance" — that fails both the brief and the contrast floor.
