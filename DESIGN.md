---
name: Asish Mahapatra portfolio
colors:
  surface: "#fbfaf3"
  deep: "#e3ecdf"
  ink: "#12342a"
  plain: "#fbfaf3"
  leaf: "#1f6b50"
  sun: "#f9c846"
  rose: "#ff9aa8"
  sky: "#6cb8ea"
typography:
  all: National Park Variable
---

# Design

**Idea.** The site is a laptop you explore. The hero is a working machine whose keyboard spells the owner's name; every section is an app window over one landscape, and the landscape's day passes as you scroll.

**Wallpaper.** `Scenery.tsx`, driven by `useScene`: morning, noon at SDE-3, golden hour at SDE-2, dusk at SDE-1, night for the internship and toolbox, sunrise for contact. Colours live in `.scenery[data-scene]`. Dark mode is the same landscape under a navy shade, with a moon.

**Career.** A chain of floating islands, newest and largest on top, going back in time as you scroll. Each project is a landmark on the ground with its gist in the rock below: name, result, one sentence, tech. Nothing important is behind a click; the dialog only adds how it was built. Island colours live in `[data-camp]`. On narrow screens each project gets its own rock. Each plaque carries a strip of the whole career with that role filled in, worked out from the dates in `career.ts`. Technologies get a small logo tile; ones without a logo get a drawn icon in `ToolIcon.tsx`. The keycap walker passes in front of landmarks and behind rock, so it never covers text.

**Laptop.** Drawn in fractions of the lid width `--w`: 16:10 screen, base 0.69 deep, laid back with a real CSS perspective (`--tilt`). Change `--w`, not the parts.

**About.** Copy is the owner's own, word for word. Phrases get marker strokes, "kinda flashy" throws confetti, "AI slop" is struck out.

**Windows.** One component, `Window.tsx`: drag by the title bar (mouse only), double-click to send home, roll up. No fake controls. Text sits in a window, a plaque or island rock, never straight on the scenery.

**Keycaps.** The brand: hero letters, dock, logo, tools, and the walker in the career scene.

**Type.** National Park, one family; hierarchy comes from size and weight.

**Icons.** Full-colour brand logos (Iconify "logos", CC0, and Devicon, MIT) for real products; vivid Lucide icons where no logo exists.

**Motion.** The lid opens once. Keys fly off as you leave. Windows rise from the dock. Landmarks grow out of the ground once, then only move while their island is on screen. Project windows grow from the landmark pressed. The search palette never animates. Reduced motion removes the walker, loops and all travel.
