import { Laptop, type LucideIcon, Mail, MountainSnow, Moon, Search, Smile, Sun, Wrench } from "lucide-react";
import { toggleTheme } from "../actions";
import { LINKS } from "../data/career";
import type { Section } from "../useVimKeys";

export const APPS: { id: Section; label: string; icon: LucideIcon; colour: string }[] = [
  { id: "top", label: "Home", icon: Laptop, colour: "plain" },
  { id: "about", label: "About", icon: Smile, colour: "rose" },
  { id: "career", label: "Career", icon: MountainSnow, colour: "leaf" },
  { id: "toolbox", label: "Toolbox", icon: Wrench, colour: "sun" },
  { id: "contact", label: "Contact", icon: Mail, colour: "sky" },
];

export function MenuBar({ section, onSearch }: { section: Section; onSearch: () => void }) {
  return (
    <header className="menubar">
      <a className="menubar__home" href="#top" aria-label="Asish Mahapatra, back to the start">
        <span className="cap cap--mini" data-colour="sun" aria-hidden="true">
          <span className="cap__top">A</span>
        </span>
        <span>{section === "top" ? "Asish Mahapatra" : APPS.find((a) => a.id === section)!.label}</span>
      </a>
      <button type="button" className="menubar__item" onClick={onSearch} aria-label="Search the site">
        <Search size={17} aria-hidden="true" />
        <span>Search</span>
        <kbd>/</kbd>
      </button>
      <button type="button" className="menubar__item" aria-label="Light or dark" onClick={(e) => toggleTheme(e.detail ? e.currentTarget : undefined)}>
        <Moon className="for-day" size={18} aria-hidden="true" />
        <Sun className="for-night" size={18} aria-hidden="true" />
      </button>
      <a className="menubar__resume" href={LINKS.resume} download>
        Resume
      </a>
    </header>
  );
}

export function Dock({ section }: { section: Section }) {
  return (
    <nav className="dock" aria-label="Sections">
      {APPS.map(({ id, label, icon: Icon, colour }) => (
        <a key={id} href={`#${id}`} aria-current={section === id ? "location" : undefined}>
          <span className="cap" data-colour={colour}>
            <span className="cap__top">
              <Icon aria-hidden="true" />
            </span>
          </span>
          {label}
        </a>
      ))}
    </nav>
  );
}
