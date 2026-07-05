/**
 * Portfolio client behavior. All progressive enhancement:
 * the page is fully readable and navigable without any of this.
 */

const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

const $ = <T extends Element = HTMLElement>(
  sel: string,
  root: ParentNode = document,
) => root.querySelector<T>(sel);
const $$ = <T extends Element = HTMLElement>(
  sel: string,
  root: ParentNode = document,
) => Array.from(root.querySelectorAll<T>(sel));

/* ============================================================
   1. Laptop open animation
   ============================================================ */
function initLaptop() {
  const laptop = $("[data-laptop]");
  if (!laptop) return;

  if (prefersReducedMotion) {
    // Already-open default; no animation.
    return;
  }

  laptop.setAttribute("data-closed", "");
  // Kick the transition on next frames so the closed state paints first.
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      laptop.setAttribute("data-animate", "");
      laptop.removeAttribute("data-closed");
    });
  });
}

/* ============================================================
   2. Terminal — scripted commands + REAL navigation
   ============================================================ */
type CmdResult = string[]; // array of HTML line strings

const SECTION_IDS = ["about", "experience", "github", "contact"] as const;

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return false;
  el.scrollIntoView({
    behavior: prefersReducedMotion ? "auto" : "smooth",
    block: "start",
  });
  // brief highlight
  el.classList.remove("section-flash");
  void (el as HTMLElement).offsetWidth;
  el.classList.add("section-flash");
  window.setTimeout(() => el.classList.remove("section-flash"), 1400);
  return true;
}

function initTerminal() {
  const terminal = $("[data-terminal]");
  const form = $<HTMLFormElement>("[data-terminal-form]");
  const input = $<HTMLInputElement>("[data-terminal-input]");
  const log = $("[data-terminal-log]");
  const screen = $("[data-terminal-screen]");
  if (!terminal || !form || !input || !log || !screen) return;

  const history: string[] = [];
  let historyIdx = -1;

  const esc = (s: string) =>
    s.replace(/[&<>"]/g, (c) =>
      c === "&" ? "&amp;" : c === "<" ? "&lt;" : c === ">" ? "&gt;" : "&quot;",
    );

  const print = (html: string, cls = "") => {
    const line = document.createElement("div");
    line.className = "tline" + (cls ? " " + cls : "");
    line.innerHTML = html;
    log.appendChild(line);
    screen.scrollTop = screen.scrollHeight;
  };

  const printCommand = (raw: string) => {
    print(
      `<span class="p">asish@portfolio ❯</span><span class="tline__cmd">${esc(raw)}</span>`,
      "tline__cmd",
    );
  };

  const commands: Record<string, () => CmdResult> = {
    help: () => [
      "available commands:",
      "  <b>about</b>       who I am (jumps to the section)",
      "  <b>stack</b>       the tools I build with",
      "  <b>experience</b>  my career timeline",
      "  <b>projects</b>    a few things I've built",
      "  <b>github</b>      live contribution activity",
      "  <b>contact</b>     how to reach me",
      "  <b>resume</b>      download my résumé",
      "  <b>whoami</b>      the short version",
      "  <b>social</b>      where to find me",
      "  <b>clear</b>       wipe the screen",
      "",
      `tip: commands like <b>about</b> actually take you there. or just scroll — totally fine.`,
    ],
    whoami: () => [
      "<span class='tline__ok'>asish mahapatra</span> — software engineer.",
      "builds fast, weird, well-made things for the web.",
      "currently: SDE-2 @ Kickdrum.",
    ],
    about: () => {
      scrollToSection("about");
      return ["<span class='tline__ok'>→</span> opening about…"];
    },
    stack: () => {
      scrollToSection("stack");
      return ["<span class='tline__ok'>→</span> cat stack.json…"];
    },
    experience: () => {
      scrollToSection("experience");
      return ["<span class='tline__ok'>→</span> loading career timeline…"];
    },
    github: () => {
      scrollToSection("github");
      return ["<span class='tline__ok'>→</span> pulling github activity…"];
    },
    activity: () => commands.github(),
    contact: () => {
      scrollToSection("contact");
      return ["<span class='tline__ok'>→</span> let's talk…"];
    },
    projects: () => {
      scrollToSection("github");
      return [
        "a few favorites:",
        "  <b>lodestar</b>   — streaming SSR framework experiments",
        "  <b>terminal-ui</b> — yes, the thing you're typing into",
        "  <b>edge-runtime</b> — sub-50ms cold starts",
        "<span class='tline__muted'>(full list lives on github — scrolling you there)</span>",
      ];
    },
    resume: () => {
      const a = document.createElement("a");
      a.href = `${import.meta.env.BASE_URL.replace(/\/$/, "")}/resume.pdf`;
      a.download = "";
      document.body.appendChild(a);
      a.click();
      a.remove();
      return [
        "<span class='tline__ok'>↓</span> downloading résumé… (placeholder — real file drops in soon)",
      ];
    },
    social: () => [
      "find me at:",
      "  github   <a href='https://github.com/asish918' target='_blank' rel='noopener'>@asish918</a>",
      "  linkedin <a href='https://linkedin.com/in/asish-mahapatra' target='_blank' rel='noopener'>in/asish-mahapatra</a>",
      "  x        <a href='https://x.com/asishbuilds' target='_blank' rel='noopener'>@asishbuilds</a>",
    ],
    clear: () => {
      log.innerHTML = "";
      return [];
    },
    sudo: () => [
      "<span class='tline__err'>nice try.</span> you don't have root here.",
      "<span class='tline__muted'>(this incident will be reported. to nobody.)</span>",
    ],
    ls: () => [
      "about/  stack/  experience/  github/  contact/  <span class='tline__accent'>secrets.env</span>",
    ],
    "cat secrets.env": () => [
      "<span class='tline__accent'>TABS_OR_SPACES=spaces</span>",
      "<span class='tline__muted'># fight me</span>",
    ],
    exit: () => ["you can't leave. there's still a contact section to see."],
  };

  const easterEggAliases: Record<string, keyof typeof commands> = {
    "sudo su": "sudo",
    "rm -rf /": "sudo",
  };

  function run(raw: string) {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    printCommand(raw.trim());
    history.push(raw.trim());
    historyIdx = history.length;

    const key = easterEggAliases[cmd] ?? cmd;
    const handler = commands[key];

    if (handler) {
      const out = handler();
      out.forEach((l) => print(l));
    } else {
      print(
        `<span class="tline__err">command not found:</span> ${esc(cmd)}. try <b>help</b>.`,
      );
    }
  }

  // Focus input when tapping/clicking anywhere on the screen.
  screen.addEventListener("mousedown", (e) => {
    if ((e.target as HTMLElement).closest("a")) return;
    // let text selection still work; only refocus on plain clicks
    window.setTimeout(() => {
      if (window.getSelection()?.toString()) return;
      input.focus();
    }, 0);
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    run(input.value);
    input.value = "";
    input.focus();
  });

  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (historyIdx > 0) {
        historyIdx--;
        input.value = history[historyIdx] ?? "";
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIdx < history.length - 1) {
        historyIdx++;
        input.value = history[historyIdx] ?? "";
      } else {
        historyIdx = history.length;
        input.value = "";
      }
    } else if (e.key === "l" && e.ctrlKey) {
      e.preventDefault();
      log.innerHTML = "";
    }
  });
}

/* ============================================================
   3. Scroll reveal (IntersectionObserver, fire once)
   ============================================================ */
function initReveal() {
  const items = $$(".reveal");
  if (
    !items.length ||
    prefersReducedMotion ||
    !("IntersectionObserver" in window)
  ) {
    items.forEach((el) => el.classList.add("is-in"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -12% 0px", threshold: 0.1 },
  );
  items.forEach((el) => io.observe(el));
}

/* ============================================================
   4. Nav: scrolled state, active link, mobile menu
   ============================================================ */
function initNav() {
  const nav = $("[data-nav]");
  if (!nav) return;

  const onScroll = () => {
    if (window.scrollY > 24) nav.setAttribute("data-scrolled", "");
    else nav.removeAttribute("data-scrolled");
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Mobile menu
  const toggle = $("[data-nav-toggle]");
  const mobile = $("[data-nav-mobile]");
  if (toggle && mobile) {
    const setOpen = (open: boolean) => {
      nav.toggleAttribute("data-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      mobile.toggleAttribute("hidden", !open);
    };
    toggle.addEventListener("click", () =>
      setOpen(!nav.hasAttribute("data-open")),
    );
    $$("[data-nav-mobile] a").forEach((a) =>
      a.addEventListener("click", () => setOpen(false)),
    );
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") setOpen(false);
    });
  }

  // Active section link via IntersectionObserver on sections.
  const navLinks = $$("[data-navlink]");
  const byHash = new Map<string, HTMLElement[]>();
  navLinks.forEach((a) => {
    const hash = a.getAttribute("data-navlink") ?? "";
    if (!byHash.has(hash)) byHash.set(hash, []);
    byHash.get(hash)!.push(a as HTMLElement);
  });

  const sections = $$("[data-section]");
  if (sections.length && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = "#" + (entry.target as HTMLElement).id;
          const active = entry.isIntersecting && entry.intersectionRatio > 0.4;
          byHash
            .get(id)
            ?.forEach((a) => a.toggleAttribute("data-active", active));
        });
      },
      { threshold: [0.4], rootMargin: "-30% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
  }
}

/* ============================================================
   5. Timeline spine fill (scale, not layout)
   ============================================================ */
function initTimeline() {
  const timeline = $("[data-timeline]");
  const fill = $("[data-timeline-fill]");
  if (!timeline || !fill) return;

  // Reveal node halos as items enter.
  if (!prefersReducedMotion && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("is-in");
        });
      },
      { rootMargin: "0px 0px -30% 0px", threshold: 0.2 },
    );
    $$(".tl-item", timeline).forEach((el) => io.observe(el));
  } else {
    $$(".tl-item", timeline).forEach((el) => el.classList.add("is-in"));
  }

  if (prefersReducedMotion) {
    fill.style.setProperty("--fill", "1");
    return;
  }

  let ticking = false;
  const update = () => {
    ticking = false;
    const rect = timeline.getBoundingClientRect();
    const vh = window.innerHeight;
    const midline = vh * 0.55;
    const progress = (midline - rect.top) / rect.height;
    const clamped = Math.max(0, Math.min(1, progress));
    fill.style.setProperty("--fill", clamped.toFixed(4));
  };
  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  update();
}

/* ============================================================
   6. Contribution graph tooltip (hover/focus)
   ============================================================ */
function initContrib() {
  const grid = $("[data-contrib-grid]");
  const tip = $("[data-contrib-tip]");
  if (!grid || !tip) return;
  const countEl = $("[data-tip-count]", tip);
  const dateEl = $("[data-tip-date]", tip);
  if (!countEl || !dateEl) return;

  const fmt = new Intl.DateTimeFormat(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  const show = (sq: HTMLElement) => {
    const count = Number(sq.dataset.count ?? "0");
    const date = sq.dataset.date ?? "";
    countEl.textContent =
      count === 0
        ? "No contributions"
        : `${count} contribution${count === 1 ? "" : "s"}`;
    try {
      dateEl.textContent = fmt.format(new Date(date + "T00:00:00"));
    } catch {
      dateEl.textContent = date;
    }
    const r = sq.getBoundingClientRect();
    tip.style.left = `${r.left + r.width / 2}px`;
    tip.style.top = `${r.top}px`;
    tip.hidden = false;
  };
  const hide = () => {
    tip.hidden = true;
  };

  grid.addEventListener("mouseover", (e) => {
    const sq = (e.target as HTMLElement).closest<HTMLElement>(".gh-sq");
    if (sq) show(sq);
  });
  grid.addEventListener("mouseout", (e) => {
    const to = (e as MouseEvent).relatedTarget as HTMLElement | null;
    if (!to || !to.closest?.(".gh-sq")) hide();
  });
  grid.addEventListener("focusin", (e) => {
    const sq = (e.target as HTMLElement).closest<HTMLElement>(".gh-sq");
    if (sq) show(sq);
  });
  grid.addEventListener("focusout", hide);
  window.addEventListener("scroll", hide, { passive: true });
}

/* ============================================================
   7. Copy-email button
   ============================================================ */
function initCopyEmail() {
  const btn = $("[data-copy-email]");
  if (!btn) return;
  const label = $("[data-copy-label]", btn);
  const email = (btn as HTMLElement).dataset.email ?? "";
  const original = label?.textContent ?? email;
  let resetTimer: number | undefined;

  // Lock the label to its initial (widest) width so swapping to the shorter
  // "copied" message never reflows the button narrower and back.
  if (label) {
    const lockWidth = () => {
      label.style.minWidth = "";
      label.style.minWidth = `${label.getBoundingClientRect().width}px`;
    };
    if (document.fonts?.ready) document.fonts.ready.then(lockWidth);
    else lockWidth();
  }

  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(email);
      if (label) label.textContent = "copied to clipboard ✓";
      btn.setAttribute("data-copied", "");
    } catch {
      if (label) label.textContent = email;
      window.location.href = `mailto:${email}`;
    }
    window.clearTimeout(resetTimer);
    resetTimer = window.setTimeout(() => {
      if (label) label.textContent = original;
      btn.removeAttribute("data-copied");
    }, 1800);
  });
}

/* ============================================================
   boot
   ============================================================ */
function boot() {
  initLaptop();
  initTerminal();
  initReveal();
  initNav();
  initTimeline();
  initContrib();
  initCopyEmail();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot);
} else {
  boot();
}
