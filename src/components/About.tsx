import { Database, MoonStar, Sparkles, Zap } from "lucide-react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { Rise } from "./Rise";
import { Window } from "./Window";

function Coffee() {
  const [sips, setSips] = useState(0);
  const empty = sips >= 4;
  return (
    <Window title="Fuel source" className="widget" delay={90}>
      <button type="button" className="widget__toy" onClick={() => setSips(empty ? 0 : sips + 1)} aria-label={empty ? "Refill the coffee" : "Take a sip of coffee"}>
        <svg viewBox="0 0 120 100" aria-hidden="true">
          <defs>
            <clipPath id="mug">
              <path d="M24 34h60v40a16 16 0 0 1-16 16H40a16 16 0 0 1-16-16z" />
            </clipPath>
          </defs>
          <g className="steam" data-off={empty || undefined} fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round">
            <path d="M42 26q-6-6 0-12t0-12" />
            <path d="M62 26q-6-6 0-12t0-12" />
          </g>
          <path d="M84 44h8a13 13 0 0 1 0 28h-8" fill="none" stroke="#cf6374" strokeWidth="8" />
          <path d="M24 34h60v40a16 16 0 0 1-16 16H40a16 16 0 0 1-16-16z" fill="#ff9aa8" />
          <g clipPath="url(#mug)">
            <rect className="coffee" x="24" y="40" width="60" height="52" fill="#5a3420" style={{ transform: `translateY(${sips * 13}px)` }} />
          </g>
        </svg>
      </button>
      <p aria-live="polite">{empty ? "Out of coffee. Coke Zero it is." : "Coffee, mostly. Occasionally Coke Zero."}</p>
    </Window>
  );
}

const SPOTS = [
  [50, 50, 0], [82, 30, 70], [18, 68, -110], [70, 76, 140], [26, 26, -40],
] as const;

function Bug() {
  const [spot, setSpot] = useState(0);
  const [x, y, turn] = SPOTS[spot % SPOTS.length]!;
  return (
    <Window title="Favorite bug" className="widget" delay={150}>
      <div className="widget__toy">
        <button type="button" className="bug" style={{ left: `${x}%`, top: `${y}%`, rotate: `${turn}deg` }} onClick={() => setSpot(spot + 1)} aria-label="Squash the bug">
          <svg viewBox="0 0 48 48" width="48" height="48" aria-hidden="true">
            <path d="M10 14l8 6M6 26h10M10 38l8-6M38 14l-8 6M42 26H32M38 38l-8-6M19 9l3 6M29 9l-3 6" stroke="#12342a" strokeWidth="3" strokeLinecap="round" />
            <ellipse cx="24" cy="28" rx="11" ry="14" fill="#c23b3b" />
            <path d="M24 16v26" stroke="#12342a" strokeWidth="2.5" />
            <circle cx="24" cy="15" r="7" fill="#12342a" />
            <circle cx="19" cy="26" r="2.4" fill="#12342a" />
            <circle cx="29" cy="32" r="2.4" fill="#12342a" />
          </svg>
        </button>
      </div>
      <p aria-live="polite">{spot ? "Won't fix. It's a feature. Told you." : "The one that was actually a feature."}</p>
    </Window>
  );
}

const bengaluru = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata" });

function status(hour: number) {
  if (hour >= 23 || hour < 1) return "Do not disturb.";
  if (hour < 8) return "Asleep, allegedly.";
  if (hour < 11) return "Loading coffee…";
  if (hour < 19) return "Shipping.";
  return "Warming up.";
}

function Clock() {
  // Set after mount: the server's clock isn't the visitor's.
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    const tick = () => setTime(bengaluru.format(new Date()));
    tick();
    const timer = window.setInterval(tick, 10_000);
    return () => window.clearInterval(timer);
  }, []);
  const [h, m] = (time ?? "23:30").split(":").map(Number) as [number, number];
  return (
    <Window title="Peak hours" className="widget" delay={200}>
      <div className="widget__toy clock">
        <svg viewBox="0 0 100 100" aria-hidden="true">
          <circle cx="50" cy="50" r="44" fill="#12342a" />
          {/* A 24-hour face with midnight at the top; the yellow arc is 11pm to 1am. */}
          <path d="M39.6 11.4A40 40 0 0 1 60.4 11.4" fill="none" stroke="#f9c846" strokeWidth="8" />
          {[0, 90, 180, 270].map((a) => (
            <path key={a} d="M50 14v7" stroke="#eaf4ed" strokeWidth="3" strokeLinecap="round" transform={`rotate(${a} 50 50)`} />
          ))}
          <path d="M50 52V24" stroke="#ff9aa8" strokeWidth="5" strokeLinecap="round" transform={`rotate(${(h + m / 60) * 15} 50 50)`} />
          <circle cx="50" cy="50" r="5" fill="#ff9aa8" />
        </svg>
        <span className="widget__now">
          {time && (
            <>
              <b>{time}</b> {status(h)}
            </>
          )}
        </span>
      </div>
      <p>That suspiciously productive 11pm–1am window.</p>
    </Window>
  );
}

function Vim() {
  const pad = useRef<HTMLDivElement>(null);
  const at = useRef([2, 1]);
  const move = (key: string) => {
    const [x, y] = at.current as [number, number];
    const [dx, dy] = { h: [-1, 0], j: [0, 1], k: [0, -1], l: [1, 0] }[key]!;
    at.current = [Math.min(4, Math.max(0, x + dx!)), Math.min(2, Math.max(0, y + dy!))];
    pad.current!.style.transform = `translate(${at.current[0]! * 100}%, ${at.current[1]! * 100}%)`;
  };
  return (
    <Window title="Editor religion" className="widget" delay={240}>
      <div className="widget__toy vim">
        <div className="vim__grid" aria-hidden="true">
          <i ref={pad} style={{ transform: "translate(200%, 100%)" }} />
        </div>
        <div className="vim__keys">
          {["h", "j", "k", "l"].map((k) => (
            <button key={k} type="button" className="cap" data-colour="plain" onClick={() => move(k)} aria-label={`Move with ${k}`}>
              <span className="cap__top">{k}</span>
            </button>
          ))}
        </div>
      </div>
      <p>Vim keybinds in everything. No, I can't stop.</p>
    </Window>
  );
}

type Tint = "sun" | "rose" | "leaf" | "sky";

/** A phrase worth stopping on: a marker stroke is drawn under it when it's scrolled to. */
function Mark({ tint, children }: { tint: Tint; children: ReactNode }) {
  return (
    <span className="mark" data-tint={tint} data-reveal>
      {children}
    </span>
  );
}

/** Throws a handful of tiny keycaps out of whatever was pressed. */
function burst(from: HTMLElement) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const box = from.getBoundingClientRect();
  for (let i = 0; i < 18; i++) {
    const bit = document.createElement("i");
    bit.className = "confetti";
    bit.style.left = `${box.left + box.width * Math.random()}px`;
    bit.style.top = `${box.top + box.height / 2}px`;
    bit.style.background = `var(--${["sun", "rose", "leaf", "sky"][i % 4]})`;
    document.body.append(bit);
    const x = (Math.random() - 0.5) * 320;
    const up = 90 + Math.random() * 150;
    const spin = (Math.random() - 0.5) * 720;
    bit
      .animate(
        [
          { transform: "none", easing: "cubic-bezier(0.23, 1, 0.32, 1)" },
          { transform: `translate(${x * 0.7}px, ${-up}px) rotate(${spin * 0.6}deg)`, opacity: 1, offset: 0.45, easing: "cubic-bezier(0.55, 0, 0.85, 0.4)" },
          { transform: `translate(${x}px, ${160 - up * 0.2}px) rotate(${spin}deg)`, opacity: 0 },
        ],
        { duration: 1100 + Math.random() * 400 },
      )
      .finished.finally(() => bit.remove());
  }
}

export function About() {
  return (
    <section className="about shell" id="about" aria-labelledby="about-title">
      <Window title="about_me.md" className="about__me">
        <div className="about__band">
          <h2 id="about-title">
            <Rise>I make software that</Rise>{" "}
            <span className="cap about__works" data-colour="leaf">
              <span className="cap__top">works.</span>
            </span>
          </h2>
        </div>
        <div className="about__prose">
          <p>
            I'm a full-stack engineer who treats <Mark tint="rose">"how it feels"</Mark> as a real requirement, not a
            nice-to-have. I like the unglamorous parts — the{" "}
            <Mark tint="sky">
              <Database aria-hidden="true" />
              migration that doesn't lose data
            </Mark>
            , the{" "}
            <Mark tint="sun">
              <Zap aria-hidden="true" />
              API that returns a sensible error and is fast
            </Mark>
            , the{" "}
            <Mark tint="leaf">
              <MoonStar aria-hidden="true" />
              deploy that doesn't page anyone at 3am
            </Mark>{" "}
            — and I like the flashy parts too. Yes, this whole page is{" "}
            <button type="button" className="flashy" onClick={(e) => burst(e.currentTarget)}>
              <Sparkles aria-hidden="true" />
              kinda flashy
            </button>
            .
          </p>
          <p>
            Give me an ambiguous problem and a blank repo and I'm genuinely happy. I ship, I measure and correct{" "}
            <span className="slop" data-reveal>
              AI slop
            </span>
            , I delete the code that didn't earn its keep, and I leave things{" "}
            <Mark tint="sun">faster and friendlier</Mark> than I found them.
          </p>
        </div>
      </Window>
      <Coffee />
      <Bug />
      <Clock />
      <Vim />
    </section>
  );
}
