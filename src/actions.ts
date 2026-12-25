import { LINKS } from "./data/career";

/** Pass the pressed control and the new theme spreads out from it; from the keyboard it's instant. */
export function toggleTheme(from?: Element) {
  const root = document.documentElement;
  const next = root.dataset.theme === "night" ? "day" : "night";
  const apply = () => {
    root.dataset.theme = next;
  };
  if (from && "startViewTransition" in document && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const box = from.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const y = box.top + box.height / 2;
    const reach = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    void document
      .startViewTransition(apply)
      .ready.then(() =>
        root.animate(
          { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${reach}px at ${x}px ${y}px)`] },
          { duration: 500, easing: "cubic-bezier(0.77, 0, 0.175, 1)", pseudoElement: "::view-transition-new(root)" },
        ),
      )
      // A second press skips the first transition; the theme is still applied.
      .catch(() => {});
  } else apply();
  try {
    localStorage.setItem("theme", next);
  } catch {
    // Private mode: the theme still changes for this visit.
  }
}

export function goTo(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  // Setting the hash scrolls and updates :target; repeat visits need a nudge.
  if (location.hash === `#${id}`) el.scrollIntoView();
  else location.hash = id;
}

export async function copyEmail(): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(LINKS.email);
    return true;
  } catch {
    return false;
  }
}
