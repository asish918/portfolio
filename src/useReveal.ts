import { useEffect } from "react";

/**
 * Marks each [data-reveal] element with data-in the first time it is seen.
 * Nothing is hidden until this runs, so the page never depends on it.
 */
export function useReveal() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          // Opened part-way down the page: treat everything above as already seen.
          if (!e.isIntersecting && e.boundingClientRect.top > 0) continue;
          e.target.setAttribute("data-in", "");
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    for (const el of document.querySelectorAll("[data-reveal]")) io.observe(el);
    document.documentElement.classList.add("motion");
    return () => {
      io.disconnect();
      document.documentElement.classList.remove("motion");
    };
  }, []);
}
