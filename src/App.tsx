import { useCallback, useEffect, useState } from "react";
import { About } from "./components/About";
import { Career, ProjectWindow } from "./components/Career";
import { Contact } from "./components/Contact";
import { Hero } from "./components/Hero";
import { Palette } from "./components/Palette";
import { Scenery } from "./components/Scenery";
import { Dock, MenuBar } from "./components/Shell";
import { Toolbox } from "./components/Toolbox";
import { ROLES } from "./data/career";
import { useReveal } from "./useReveal";
import { isTyping, useScene, useVimKeys } from "./useVimKeys";

export function App() {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [vim, setVim] = useState(true);
  const [project, setProject] = useState<{ id: string | null; from: Element | null }>({ id: null, from: null });
  const section = useScene();
  useVimKeys(vim);
  useReveal();

  const open = useCallback((id: string | null, from: Element | null = null) => setProject({ id, from }), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const slash = e.key === "/" && vim && !isTyping(e);
      const cmdK = e.key === "k" && (e.metaKey || e.ctrlKey);
      if ((!slash && !cmdK) || document.querySelector("dialog[open]")) return;
      e.preventDefault();
      setPaletteOpen((o) => slash || !o);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [vim]);

  return (
    <>
      <a className="skip" href="#about">
        Skip to content
      </a>
      <Scenery />
      <MenuBar section={section} onSearch={() => setPaletteOpen(true)} />
      <main>
        <Hero onOpen={open} />
        <About />
        <Career onOpen={open} />
        <Toolbox />
        <Contact />
      </main>
      <Dock section={section} />
      <ProjectWindow {...project} onChange={open} />
      <Palette open={paletteOpen} onOpenChange={setPaletteOpen} vim={vim} onVim={setVim} onProject={open} />
      <noscript>
        <div className="plain">
          {ROLES.map((r) => (
            <section key={r.id}>
              <h2>
                {r.title}, {r.period}
              </h2>
              {r.projects.map((p) => (
                <div key={p.id}>
                  <h3>{p.name}</h3>
                  <p>{p.result}</p>
                  <ul>
                    {p.points.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>
          ))}
        </div>
      </noscript>
    </>
  );
}
