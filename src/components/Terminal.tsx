import { type ReactNode, type RefObject, useEffect, useRef, useState } from "react";
import { goTo } from "../actions";
import { LINKS, PROJECTS } from "../data/career";

interface Line {
  kind?: "command" | "error" | "quiet" | "success";
  body: ReactNode;
}

const external = (href: string, label: string) => (
  <a href={href} target="_blank" rel="noreferrer">
    {label}
  </a>
);
const quiet = (body: string): Line => ({ kind: "quiet", body });
const jump = (id: string, body: string) => () => {
  goTo(id);
  return [{ body }];
};

const HELP = [
  ["about", "who I am"],
  ["career", "walk the timeline"],
  ["projects", "things I've built"],
  ["stack", "tools I build with"],
  ["contact", "how to reach me"],
  ["resume", "the PDF"],
  ["social", "where to find me"],
  ["clear", "wipe the screen"],
] as const;

export interface TerminalState {
  lines: Line[];
  input: string;
  setInput: (value: string | ((v: string) => string)) => void;
  run: (raw?: string) => void;
  recall: (by: -1 | 1) => void;
  clear: () => void;
}

export function useTerminal(onOpen: (project: string) => void): TerminalState {
  const [lines, setLines] = useState<Line[]>([]);
  const [input, setInput] = useState("");
  const history = useRef<string[]>([]);
  const cursor = useRef(0);

  const commands: Record<string, () => Line[]> = {
    help: () => [
      { body: <span className="term__help">{HELP.flatMap(([c, d]) => [<b key={c}>{c}</b>, <span key={d}>{d}</span>])}</span> },
      quiet("There may be others. ls around."),
    ],
    whoami: () => [{ body: "asish mahapatra, senior software engineer." }, { body: "builds fast, weird, well-made things." }],
    about: jump("about", "Opening about…"),
    career: jump("career", "Lacing up boots…"),
    stack: jump("toolbox", "cat stack.json…"),
    contact: jump("contact", "Let's talk…"),
    projects: () => [
      {
        body: (
          <span className="term__list">
            {PROJECTS.map((p) => (
              <button key={p.id} type="button" onClick={() => onOpen(p.id)}>
                {p.name}
              </button>
            ))}
          </span>
        ),
      },
    ],
    resume: () => {
      window.open(LINKS.resume, "_blank", "noopener");
      return [{ body: "Opening the resume…" }];
    },
    social: () => [
      { body: <>github {external(LINKS.github, "@asish918")}</> },
      { body: <>linkedin {external(LINKS.linkedin, "in/asishmahapatra918")}</> },
    ],
    hire: () => [
      quiet("[sudo] password for recruiter: ********"),
      { kind: "success", body: "Access granted. Excellent choice." },
      {
        body: (
          <span className="term__list">
            <button type="button" onClick={() => goTo("contact")}>
              Say hello
            </button>
            {external(LINKS.resume, "Read the resume")}
            {external(LINKS.linkedin, "Find me on LinkedIn")}
          </span>
        ),
      },
    ],
    sudo: () => [
      { kind: "error", body: "Nice try. You don't have root here." },
      quiet("(This incident will be reported. To nobody.)"),
    ],
    ls: () => [{ body: "about/  career/  toolbox/  contact/  secrets.env" }],
    "cat secrets.env": () => [{ body: "TABS_OR_SPACES=spaces" }, quiet("# fight me")],
    exit: () => [{ body: "You can't leave. There's still a contact section to see." }],
    vim: () => [{ body: "You're already in it. Everything here is vim if you believe." }, quiet("Try j and k outside this window.")],
    asish: () => [{ body: "You typed my name. We should probably talk." }],
  };
  const aliases: Record<string, string> = {
    experience: "career", work: "career", toolbox: "stack", hi: "asish", hello: "asish", ":q": "exit", ":wq": "exit", ":q!": "exit", nvim: "vim", "?": "help",
  };

  const clear = () => {
    setLines([]);
    setInput("");
  };
  const run = (raw = input) => {
    const text = raw.trim();
    const cmd = text.toLowerCase().replace(/\s+/g, " ");
    setInput("");
    if (cmd) history.current.push(text);
    cursor.current = history.current.length;
    if (cmd === "clear") return clear();
    const key = cmd === "" ? "help" : /^(sudo )?hire\b/.test(cmd) ? "hire" : cmd.startsWith("sudo") || cmd.startsWith("rm ") ? "sudo" : (aliases[cmd] ?? cmd);
    const out = Object.hasOwn(commands, key)
      ? commands[key]!()
      : [{ kind: "error" as const, body: `command not found: ${text}. Try help.` }];
    setLines((l) => [...l, { kind: "command", body: text || "help" }, ...out]);
  };
  const recall = (by: -1 | 1) => {
    cursor.current = Math.min(history.current.length, Math.max(0, cursor.current + by));
    setInput(history.current[cursor.current] ?? "");
  };
  return { lines, input, setInput, run, recall, clear };
}

export function Terminal({ term, inputRef }: { term: TerminalState; inputRef: RefObject<HTMLInputElement | null> }) {
  const screen = useRef<HTMLDivElement>(null);
  useEffect(() => {
    // Only after a command, so the greeting stays put on load.
    if (term.lines.length) screen.current!.scrollTop = screen.current!.scrollHeight;
  }, [term.lines]);

  return (
    <div
      className="term"
      onClick={(e) => {
        if (!(e.target as Element).closest("a, button") && !getSelection()?.toString()) inputRef.current?.focus({ preventScroll: true });
      }}
    >
      <div className="term__screen" ref={screen}>
        <div className="term__hello">
          <p className="term__quiet">Booting portfolio.sh… ready.</p>
          <p className="term__name">
            <span className="term__hand" aria-hidden="true">
              👋
            </span>{" "}
            hey, I'm Asish.
          </p>
          <p>Senior Software Engineer who ships.</p>
          <p className="term__quiet">
            Psst, the laptop's real. Type <b>help</b>, or just scroll.
          </p>
        </div>
        <div role="log" aria-label="Terminal output">
          {term.lines.map((l, i) => (
            <div key={i} className={`term__line ${l.kind ? `term__${l.kind}` : ""}`}>
              {l.body}
            </div>
          ))}
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            term.run();
          }}
        >
          <span aria-hidden="true">~ ❯</span>
          <input
            ref={inputRef}
            aria-label="Terminal command"
            value={term.input}
            onChange={(e) => term.setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "ArrowUp" || e.key === "ArrowDown") {
                e.preventDefault();
                term.recall(e.key === "ArrowUp" ? -1 : 1);
              } else if (e.key === "l" && e.ctrlKey) {
                e.preventDefault();
                term.clear();
              } else if (e.key === "Escape") e.currentTarget.blur();
            }}
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="go"
          />
        </form>
      </div>
      <div className="term__chips">
        {["help", "career", "whoami", "sudo hire asish"].map((c) => (
          <button key={c} type="button" onClick={() => term.run(c)}>
            {c}
          </button>
        ))}
      </div>
    </div>
  );
}
