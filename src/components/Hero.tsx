import { CornerDownLeft, Delete, Moon, Sun, Volume2, VolumeX, Zap } from "lucide-react";
import { type CSSProperties, useCallback, useEffect, useRef, useState } from "react";
import { toggleTheme } from "../actions";
import { clack } from "../sound";
import { Terminal, useTerminal } from "./Terminal";

const NAME = "ASISHMAHAPATRA";
const COLOURS = ["plain", "leaf", "sun", "rose"] as const;
/** The colourway the board ships with; every press moves a key one step on. */
const START = [2, 0, 0, 0, 0, 1, 0, 0, 0, 3, 0, 0, 0, 1];
const SPECIAL: Record<string, string> = { " ": "space", Enter: "enter", Backspace: "delete", Escape: "esc" };

/** Where each key flies as the page scrolls: fixed values, so server and client agree. */
const FLIGHT = [
  [-5, -46, -24], [-2, -22, 14], [1, -58, -12], [3, -30, 26], [6, -50, 16],
  [-7, -26, 18], [-4, -52, -20], [-2, -18, 10], [0, -44, 24], [1, -24, -16],
  [3, -56, 12], [4, -20, -22], [6, -48, 20], [8, -30, -14],
] as const;

/** Board positions a physical key maps to: every matching letter, or one of the special keys. */
const keysFor = (key: string): string[] =>
  SPECIAL[key] ? [SPECIAL[key]] : key.length === 1 ? [...NAME].flatMap((c, i) => (c === key.toUpperCase() ? [String(i)] : [])) : [];

export function Hero({ onOpen }: { onOpen: (project: string) => void }) {
  const [colours, setColours] = useState(START);
  const [down, setDown] = useState<ReadonlySet<string>>(new Set());
  const [sound, setSound] = useState(false);
  /** Keys physically held, so each one clacks once on the way down and once on the way up. */
  const held = useRef(new Map<string, boolean>());
  const input = useRef<HTMLInputElement>(null);
  const term = useTerminal(onOpen);

  const press = useCallback(
    (keys: string[]) => {
      setDown((d) => new Set([...d, ...keys]));
      setColours((c) => c.map((v, i) => (keys.includes(String(i)) ? (v + 1) % COLOURS.length : v)));
    },
    [],
  );
  const strike = useCallback(
    (id: string, wide: boolean) => {
      held.current.set(id, wide);
      if (sound) clack("down", wide);
    },
    [sound],
  );
  const lift = useCallback(
    (id: string) => {
      const wide = held.current.get(id);
      if (held.current.delete(id) && sound) clack("up", wide);
    },
    [sound],
  );
  const release = useCallback((keys?: string[]) => {
    setDown((d) => (keys ? new Set([...d].filter((k) => !keys.includes(k))) : new Set()));
  }, []);

  useEffect(() => {
    const onDown = (e: KeyboardEvent) => {
      if (e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement;
      // Typing in the terminal works the keyboard; typing anywhere else on the page doesn't.
      if (target !== input.current && target.closest?.("input, textarea, button, a, dialog, [role=dialog]")) return;
      const keys = keysFor(e.key);
      if (keys.length) press(keys);
      if (e.key.length === 1 || SPECIAL[e.key]) strike(e.code, e.key in SPECIAL && e.key !== "Escape");
    };
    const onUp = (e: KeyboardEvent) => {
      release(keysFor(e.key));
      lift(e.code);
    };
    // Keys held while the window loses focus never send keyup.
    const onBlur = () => {
      release();
      held.current.clear();
    };
    window.addEventListener("keydown", onDown);
    window.addEventListener("keyup", onUp);
    window.addEventListener("blur", onBlur);
    return () => {
      window.removeEventListener("keydown", onDown);
      window.removeEventListener("keyup", onUp);
      window.removeEventListener("blur", onBlur);
    };
  }, [press, release, strike, lift]);

  /** Wires a cap to the pointer. The caps are a second way to type, so assistive tech skips them. */
  const cap = (key: string, act: () => void) => {
    const up = () => {
      release([key]);
      lift(key);
    };
    return {
      "aria-hidden": true,
      "data-down": down.has(key) || undefined,
      onPointerDown: () => {
        press([key]);
        strike(key, ["space", "enter", "delete"].includes(key));
        act();
      },
      onPointerUp: up,
      onPointerLeave: up,
      onPointerCancel: up,
    };
  };

  return (
    <section className="hero" id="top" aria-label="Introduction">
      <h1 className="sr-only">Asish Mahapatra</h1>
      <div className="laptop">
        <div className="laptop__lid">
          <i className="laptop__camera" />
          <Terminal term={term} inputRef={input} />
        </div>
        <div className="laptop__deck">
          <i className="laptop__hinge" />
          <div className="board">
            {[...NAME].map((letter, i) => (
              <span
                key={i}
                className="cap cap--letter"
                data-colour={COLOURS[colours[i]!]}
                style={
                  {
                    "--i": i,
                    "--dx": `${FLIGHT[i]![0]}vw`,
                    "--dy": `${FLIGHT[i]![1]}vh`,
                    "--spin": `${FLIGHT[i]![2]}deg`,
                  } as CSSProperties
                }
                {...cap(String(i), () => term.setInput((v) => v + letter.toLowerCase()))}
              >
                <span className="cap__top">{letter}</span>
              </span>
            ))}
            <button
              type="button"
              className="cap cap--sound"
              data-colour="plain"
              aria-pressed={sound}
              aria-label="Key sounds"
              title="Key sounds"
              onClick={() => {
                if (!sound) {
                  clack("down");
                  setTimeout(() => clack("up"), 90);
                }
                setSound(!sound);
              }}
            >
              <span className="cap__top">{sound ? <Volume2 aria-hidden="true" /> : <VolumeX aria-hidden="true" />}</span>
            </button>
            <button
              type="button"
              className="cap cap--theme"
              data-colour="plain"
              aria-label="Switch between light and dark"
              title="Light or dark"
              onClick={(e) => toggleTheme(e.detail ? e.currentTarget : undefined)}
            >
              <span className="cap__top">
                <Moon className="for-day" aria-hidden="true" />
                <Sun className="for-night" aria-hidden="true" />
              </span>
            </button>
            <span className="cap cap--delete" data-colour="rose" {...cap("delete", () => term.setInput((v) => v.slice(0, -1)))}>
              <span className="cap__top">
                <Delete />
              </span>
            </span>
            <span className="cap cap--esc" data-colour="plain" {...cap("esc", () => term.setInput(""))}>
              <span className="cap__top">esc</span>
            </span>
            <span className="cap cap--space" data-colour="leaf" {...cap("space", () => term.setInput((v) => `${v} `))}>
              <span className="cap__top" />
            </span>
            <span className="cap cap--enter" data-colour="sun" {...cap("enter", () => term.run())}>
              <span className="cap__top">
                enter <CornerDownLeft />
              </span>
            </span>
          </div>
          <div className="laptop__palm" aria-hidden="true">
            <span className="sticker">{"{ }"}</span>
            <span className="sticker">$ _</span>
            <i className="laptop__pad" />
            <span className="sticker">
              <Zap fill="currentColor" />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
