import { useEffect, useState } from "react";
import { goTo } from "./actions";
import { ROLES } from "./data/career";

export type Section = "top" | "about" | "career" | "toolbox" | "contact";
const CAREER = ROLES.map((r) => r.id);
/** Everywhere j and k stop, in page order. */
export const STOPS: string[] = ["top", "about", ...CAREER, "toolbox", "contact"];
const sectionOf = (stop: string) => (CAREER.includes(stop) ? "career" : stop) as Section;

export const isTyping = (e: KeyboardEvent) =>
  e.metaKey || e.ctrlKey || e.altKey || !!(e.target as HTMLElement).closest?.("input, textarea, dialog, [role=dialog]");

/** The last stop whose top is above `line`, except at the very bottom of the page. */
function stopAt(line: number) {
  if (scrollY > 0 && innerHeight + scrollY >= document.documentElement.scrollHeight - 2) return STOPS.length - 1;
  const tops = STOPS.map((id) => document.getElementById(id)!.getBoundingClientRect().top);
  return Math.max(0, tops.findLastIndex((top) => top < line));
}

/** j and k move by stop, gg and G jump to the ends. */
export function useVimKeys(enabled: boolean) {
  useEffect(() => {
    if (!enabled) return;
    let lastG = 0;
    const onKey = (e: KeyboardEvent) => {
      if (isTyping(e)) return;
      if (e.key === "G") return goTo("contact");
      if (e.key === "g") {
        if (e.timeStamp - lastG < 600) goTo("top");
        lastG = e.timeStamp;
        return;
      }
      if (e.key !== "j" && e.key !== "k") return;
      const next = STOPS[stopAt(120) + (e.key === "j" ? 1 : -1)];
      if (next) goTo(next);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [enabled]);
}

/** Moves the wallpaper through the day, and reports the section being viewed. */
export function useScene(): Section {
  const [section, setSection] = useState<Section>("top");
  useEffect(() => {
    const scenery = document.querySelector<HTMLElement>(".scenery")!;
    const ridges = [...scenery.querySelectorAll<SVGElement>(".scenery__ridge")];
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    const update = () => {
      frame = 0;
      const stop = STOPS[stopAt(innerHeight * 0.6)]!;
      if (scenery.dataset.scene !== stop) scenery.dataset.scene = stop;
      setSection(sectionOf(stop));
      if (still) return;
      const along = scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight);
      ridges.forEach((r, i) => {
        r.style.transform = `translate3d(${-along * (8 + i * 9)}%, 0, 0)`;
      });
    };
    const queue = () => {
      frame ||= requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, []);
  return section;
}
