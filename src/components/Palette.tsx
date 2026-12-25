import { Command } from "cmdk";
import { useState } from "react";
import { copyEmail, goTo, toggleTheme } from "../actions";
import { LINKS, ROLES } from "../data/career";
import { APPS } from "./Shell";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  vim: boolean;
  onVim: (on: boolean) => void;
  onProject: (id: string) => void;
}

/** Replies for people who type shell commands into anything with a cursor. */
function reply(input: string): string {
  const cmd = input.trim().toLowerCase();
  if (/^(sudo )?hire\b/.test(cmd)) return "Access granted. Excellent choice. My email is in Contact.";
  if (cmd.startsWith("sudo") || cmd.startsWith("rm ")) return "Nice try. You don't have root here.";
  if (cmd === "ls") return "about/  career/  toolbox/  contact/  secrets.env";
  if (cmd === "cat secrets.env") return "TABS_OR_SPACES=spaces  # fight me";
  if (cmd === "whoami") return "Someone with excellent taste in portfolios.";
  if (cmd === "exit" || cmd === ":q" || cmd === ":wq") return "You can't leave. There's still a contact section to see.";
  return `command not found: ${input.trim()}. Try a technology, or "resume".`;
}

export function Palette({ open, onOpenChange, vim, onVim, onProject }: Props) {
  const [query, setQuery] = useState("");

  const change = (next: boolean) => {
    onOpenChange(next);
    if (!next) setQuery("");
  };
  /** Close first: the dialog restores focus and scroll before we move the page. */
  const run = (action: () => void) => () => {
    change(false);
    requestAnimationFrame(() => requestAnimationFrame(action));
  };

  return (
    <Command.Dialog open={open} onOpenChange={change} label="Jump to anything on this site" loop>
      <Command.Input value={query} onValueChange={setQuery} placeholder="Where to?" />
      <Command.List>
        <Command.Empty>{reply(query)}</Command.Empty>
        <Command.Group heading="Go to">
          {APPS.map((s) => (
            <Command.Item key={s.id} onSelect={run(() => goTo(s.id))}>
              {s.label}
            </Command.Item>
          ))}
        </Command.Group>
        <Command.Group heading="Projects">
          {ROLES.flatMap((r) =>
            r.projects.map((p) => (
              <Command.Item key={p.id} value={p.name} keywords={[...p.tech, r.title, r.level]} onSelect={run(() => onProject(p.id))}>
                <span>{p.name}</span>
                <span className="palette__meta">{r.level}</span>
              </Command.Item>
            )),
          )}
        </Command.Group>
        <Command.Group heading="Actions">
          <Command.Item keywords={["cv", "download", "pdf"]} onSelect={run(() => window.open(LINKS.resume, "_blank", "noopener"))}>
            Open resume
          </Command.Item>
          <Command.Item keywords={["contact", "mail", "hire"]} onSelect={run(() => void copyEmail().then(() => goTo("contact")))}>
            Copy email address
          </Command.Item>
          <Command.Item keywords={["dark", "light", "theme", "night", "day"]} onSelect={run(() => toggleTheme())}>
            Switch light or dark
          </Command.Item>
          <Command.Item keywords={["vim", "accessibility"]} onSelect={run(() => onVim(!vim))}>
            {vim ? "Turn off" : "Turn on"} j, k and / shortcuts
          </Command.Item>
        </Command.Group>
      </Command.List>
    </Command.Dialog>
  );
}
