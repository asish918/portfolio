import { ArrowLeft, ArrowRight } from "lucide-react";
import { type CSSProperties, useEffect, useRef } from "react";
import { PROJECTS, type Role, ROLES } from "../data/career";
import { scatter } from "../scatter";
import { Landmark, SIZE } from "./Landmarks";
import { TechList } from "./ToolIcon";

/** Conifers up high and in the forest, round trees where it's warmer. The island's colours come from CSS. */
function Tree({ seed, side }: { seed: number; side: "left" | "right" }) {
  const size = 0.6 + scatter(seed) * 0.5;
  return (
    <svg
      className="tree"
      viewBox="-40 -132 80 132"
      aria-hidden="true"
      style={{ [side]: `${(scatter(seed + 50) * 7 - 3).toFixed(1)}%`, "--w": Math.round(80 * size), "--h": Math.round(132 * size) } as CSSProperties}
    >
      <path d="M-4 0v-34h8V0z" fill="#6b4630" />
      <g className="tree__conifer">
        <path d="M0-128 26-76H12l24 50h-72l24-50h-14z" />
        <path className="tree__snow" d="M0-128l14 28-8-3-6 7-6-7-8 3z" />
      </g>
      <path className="tree__round" d="M0-104c24 0 34 18 32 34 8 18-6 42-32 42s-40-24-32-42c-2-16 8-34 32-34z" />
    </svg>
  );
}

/** Months since year 0 for "Jul 2025"; null for "now". */
const month = (date: string) => (date === "now" ? null : new Date(`1 ${date} UTC`).getUTCMonth() + 12 * Number(date.slice(-4)));

const SPANS = ROLES.map((r) => {
  const [from, to] = r.period.split(" to ") as [string, string];
  const end = month(to);
  return { id: r.id, from, to, months: end === null ? null : end - month(from)! };
}).reverse();

/** How long the role lasted, and where it falls in the whole career so far. */
function Tenure({ role }: { role: Role }) {
  const span = SPANS.find((s) => s.id === role.id)!;
  const { months } = span;
  const length = months === null ? "Now" : months % 12 ? `${months} months` : months === 12 ? "1 year" : `${months / 12} years`;
  return (
    <div className="tenure" data-reveal>
      <p>
        Kickdrum
        <span className="tenure__dates">
          {months === null && "since"}
          <time>{span.from}</time>
          {months !== null && (
            <>
              <ArrowRight size={16} aria-hidden="true" />
              <span className="sr-only">to</span>
              <time>{span.to}</time>
            </>
          )}
        </span>
        <b data-now={months === null || undefined}>{length}</b>
      </p>
      <div className="tenure__line" aria-hidden="true">
        {/* An open-ended role is drawn as half a year, fading out. */}
        {SPANS.map((s) => (
          <i key={s.id} data-on={s.id === role.id || undefined} data-open={s.months === null || undefined} style={{ flexGrow: s.months ?? 6 }} />
        ))}
      </div>
    </div>
  );
}

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

interface Props {
  onOpen: (project: string, from: Element) => void;
}

/** Floating islands, newest on top. Landmarks stand on the ground; the work is written in the rock. */
export function Career({ onOpen }: Props) {
  const section = useRef<HTMLElement>(null);
  const walker = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = section.current!;
    // Landmarks only animate while their island is on screen.
    const seen = new IntersectionObserver((entries) => {
      for (const e of entries) (e.target as HTMLElement).toggleAttribute("data-active", e.isIntersecting);
    });
    root.querySelectorAll(".island").forEach((el) => seen.observe(el));
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return () => seen.disconnect();

    const el = walker.current!;
    let grounds: { y: number; left: number; right: number }[] = [];
    let frame = 0;
    let lastX = 0;

    /** Every stretch of ground, top to bottom. Side-by-side rocks are one stretch; on phones each stands alone. */
    const measure = () => {
      const box = root.getBoundingClientRect();
      grounds = [];
      for (const rock of root.querySelectorAll(".rock")) {
        const r = rock.getBoundingClientRect();
        const y = r.top - box.top;
        const last = grounds.at(-1);
        if (last && Math.abs(last.y - y) < 4) last.right = r.right - box.left;
        else grounds.push({ y, left: r.left - box.left, right: r.right - box.left });
      }
      queue();
    };

    const update = () => {
      frame = 0;
      // A scroll can arrive before the first measurement.
      if (!grounds.length) return;
      const size = el.offsetWidth;
      const focus = innerHeight * 0.6 - root.getBoundingClientRect().top;
      // Zigzag: right across the first island, left across the next.
      const ends = grounds.map((g, i) => {
        const near = g.left + size;
        const far = g.right - size * 2;
        return i % 2 ? [far, near] : [near, far];
      });
      let x = ends[0]![0]!;
      let y = grounds[0]!.y;
      let falling = false;
      for (const [i, g] of grounds.entries()) {
        const next = grounds[i + 1];
        const walk = Math.min(innerHeight * 0.27, next ? (next.y - g.y) * 0.4 : Infinity);
        const [from, to] = ends[i]! as [number, number];
        if (focus < g.y - walk) break;
        const t = clamp((focus - g.y + walk) / (walk * 2), 0, 1);
        x = from + (to - from) * t;
        y = g.y;
        falling = false;
        if (next && focus > g.y + walk) {
          const nextWalk = Math.min(innerHeight * 0.27, grounds[i + 2] ? (grounds[i + 2]!.y - next.y) * 0.4 : Infinity);
          const drop = clamp((focus - g.y - walk) / (next.y - nextWalk - g.y - walk), 0, 1);
          x = to + (ends[i + 1]![0]! - to) * drop;
          y = g.y + (next.y - g.y) * drop;
          falling = drop < 1;
        }
      }
      const step = falling ? 0 : Math.sin(x / 15);
      const tilt = falling ? Math.sin(y / 70) * 9 : 0;
      el.style.transform = `translate3d(${x}px, ${y - size * 1.24 - Math.abs(step) * 5}px, 0) rotate(${tilt}deg)`;
      el.toggleAttribute("data-falling", falling);
      if (!falling && Math.abs(x - lastX) > 0.5) el.dataset.facing = x > lastX ? "right" : "left";
      lastX = x;
      const [a, b] = el.querySelectorAll<HTMLElement>(".walker__leg");
      a!.style.rotate = `${step * 28}deg`;
      b!.style.rotate = `${step * -28}deg`;
    };
    const queue = () => {
      frame ||= requestAnimationFrame(update);
    };

    // Covers window resizes and the font arriving.
    const resized = new ResizeObserver(measure);
    resized.observe(root);
    window.addEventListener("scroll", queue, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      seen.disconnect();
      resized.disconnect();
      window.removeEventListener("scroll", queue);
    };
  }, []);

  return (
    <section className="career" id="career" ref={section} aria-labelledby="career-title">
      <h2 className="sr-only" id="career-title">
        Career
      </h2>
      <div className="walker" ref={walker} data-facing="right" aria-hidden="true">
        <svg className="walker__chute" viewBox="0 0 120 90">
          <path d="M8 44 60 88l52-44M42 44l18 44 18-44" fill="none" stroke="#12342a" strokeWidth="2.5" />
          <path d="M4 46a56 44 0 0 1 112 0q-9-8-18 0-10-8-19 0-10-8-19 0-9-8-19 0-9-8-19 0-9-8-18 0z" fill="#ff9aa8" />
          <path d="M41 46Q44 12 60 2q16 10 19 44-10-8-19 0-9-8-19 0z" fill="#fbfaf3" />
        </svg>
        <i className="walker__leg" />
        <i className="walker__leg" />
        <span className="cap" data-colour="sun">
          <span className="cap__top">A</span>
        </span>
      </div>

      {ROLES.map((r, i) => (
        <article key={r.id} id={r.id} className="island" data-camp={r.id} aria-labelledby={`${r.id}-title`} style={{ "--n": r.projects.length } as CSSProperties}>
          <header className="plaque">
            <span className="cap" data-colour={["sun", "rose", "leaf", "sky"][i]}>
              <span className="cap__top">{r.level}</span>
            </span>
            <div>
              <h3 id={`${r.id}-title`}>{r.title}</h3>
              <Tenure role={r} />
            </div>
          </header>
          <ul>
            {r.projects.map((p, j) => (
              <li key={p.id} data-reveal style={{ "--delay": `${Math.round(80 * Math.sqrt(j))}ms` } as CSSProperties}>
                <div className="ground">
                  <Tree seed={i * 10 + j} side="left" />
                  <Tree seed={i * 10 + j + 5} side="right" />
                  {/* A bigger target for the button below, which is where keyboards and screen readers find it. */}
                  <button
                    type="button"
                    tabIndex={-1}
                    aria-hidden="true"
                    className="landmark"
                    style={{ "--w": SIZE[p.id]![0], "--h": SIZE[p.id]![1] } as CSSProperties}
                    onClick={(e) => onOpen(p.id, e.currentTarget)}
                  >
                    <Landmark project={p.id} />
                  </button>
                </div>
                <div className="rock">
                  <h4>{p.name}</h4>
                  <p className="rock__result">{p.result}</p>
                  <p>{p.gist}</p>
                  <TechList tech={p.tech} />
                  <button type="button" onClick={(e) => onOpen(p.id, e.currentTarget)} aria-label={`How it was built: ${p.name}`}>
                    How it was built
                    <ArrowRight size={17} aria-hidden="true" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </article>
      ))}
    </section>
  );
}

interface ProjectProps {
  id: string | null;
  from: Element | null;
  onChange: (id: string | null) => void;
}

/** A project's own window, opened from its landmark. */
export function ProjectWindow({ id, from, onChange }: ProjectProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const index = PROJECTS.findIndex((p) => p.id === id);
  const project = PROJECTS.find((p) => p.id === id);
  const role = ROLES.find((r) => r.projects.some((p) => p.id === id));

  useEffect(() => {
    const el = ref.current!;
    if (!id) return el.close();
    if (el.open) return void el.querySelector(".project__scroll")?.scrollTo(0, 0);
    el.toggleAttribute("data-instant", !from);
    el.showModal();
    if (from) {
      const a = from.getBoundingClientRect();
      const [w, h] = [el.offsetWidth, el.offsetHeight];
      el.style.transformOrigin = `${a.left + a.width / 2 - (innerWidth - w) / 2}px ${a.top + a.height / 2 - (innerHeight - h) / 2}px`;
    }
  }, [id, from]);

  const go = (by: number) => onChange(PROJECTS[(index + by + PROJECTS.length) % PROJECTS.length]!.id);

  return (
    <dialog
      ref={ref}
      className="window project"
      aria-labelledby="project-title"
      onClose={() => onChange(null)}
      onClick={(e) => e.target === e.currentTarget && onChange(null)}
    >
      {project && role && (
        <div className="project__frame">
          <div className="window__bar">
            <span>
              {role.level}, {role.period}
            </span>
            <button type="button" onClick={() => onChange(null)}>
              Close
            </button>
          </div>
          <div className="project__scroll">
            <div className="project__scene" data-camp={role.id}>
              <Landmark project={project.id} />
            </div>
            <div className="project__body">
              <h2 id="project-title">{project.name}</h2>
              <p className="project__result">{project.result}</p>
              <ul>
                {project.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <TechList tech={project.tech} />
            </div>
          </div>
          <div className="project__nav">
            <button type="button" onClick={() => go(-1)}>
              <ArrowLeft size={18} aria-hidden="true" /> Previous
            </button>
            <button type="button" onClick={() => go(1)}>
              Next <ArrowRight size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
