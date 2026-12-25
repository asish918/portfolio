import { type CSSProperties, useState } from "react";
import { TOOLBOX } from "../data/career";
import { Rise } from "./Rise";
import { ToolIcon } from "./ToolIcon";
import { Window } from "./Window";

const TILTS = [9, -7, 5, -10, 7, -5, 10, -8];
const ALL = "Everything";

export function Toolbox() {
  const [folder, setFolder] = useState(ALL);
  return (
    <section className="toolbox shell" id="toolbox" aria-labelledby="toolbox-title">
      <Window title="/usr/local/toolbox" className="finder">
        <div className="finder__side" role="group" aria-label="Show tools from">
          {[ALL, ...TOOLBOX.map((g) => g.name)].map((name) => (
            <button key={name} type="button" aria-pressed={folder === name} onClick={() => setFolder(name)}>
              {name}
            </button>
          ))}
        </div>
        <div className="finder__main">
          <h2 id="toolbox-title">
            <Rise>The toolbox, honestly.</Rise>
          </h2>
          <ul>
            {TOOLBOX.flatMap((g) =>
              g.tools.map((t, i) => (
                <li
                  key={t.name}
                  className="tool drop"
                  data-reveal
                  // Dimmed rather than removed, so nothing jumps around.
                  data-dim={(folder !== ALL && folder !== g.name) || undefined}
                  // Gaps shrink along the row, so it lands as a clatter rather than a metronome.
                  style={{ "--delay": `${Math.round(95 * Math.sqrt(i))}ms`, "--tilt": `${TILTS[i % 8]}deg` } as CSSProperties}
                >
                  <span className="cap" data-colour="plain">
                    <span className="cap__top">
                      <ToolIcon icon={t.icon} />
                    </span>
                  </span>
                  {t.name}
                </li>
              )),
            )}
          </ul>
        </div>
      </Window>
    </section>
  );
}
