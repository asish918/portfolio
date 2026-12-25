import { AppWindow, Boxes, BrainCircuit, DatabaseZap, Droplets, Gavel, Layers, type LucideIcon, MessagesSquare, Network, Plug, Puzzle, RadioTower, Rss, Server, ShieldCheck, Table2 } from "lucide-react";
import { TOOLBOX } from "../data/career";

/** Tools and ideas without a logo of their own. */
const DRAWN: Record<string, [LucideIcon, string]> = {
  sql: [Table2, "#1f6fd6"],
  cdk: [Boxes, "#e07a00"],
  cedar: [ShieldCheck, "#1d8a4e"],
  debezium: [DatabaseZap, "#0f9b8e"],
  skills: [BrainCircuit, "#d9447a"],
  mcp: [Plug, "#7a45d1"],
  subagents: [Network, "#1f6fd6"],
  context: [Layers, "#e07a00"],
  judge: [Gavel, "#c23b3b"],
  riverpod: [Droplets, "#1f6fd6"],
  stomp: [MessagesSquare, "#c25a12"],
  signalr: [RadioTower, "#7a45d1"],
  sse: [Rss, "#e07a00"],
  federation: [Puzzle, "#1d8a4e"],
  frontend: [AppWindow, "#d9447a"],
  backend: [Server, "#1f6fd6"],
};

/** Icon for each technology a project can name. */
export const TECH_ICON: Record<string, string> = {
  ...Object.fromEntries(TOOLBOX.flatMap((g) => g.tools.map((t) => [t.name, t.icon]))),
  "AWS CDK": "cdk",
  Redux: "redux",
  Riverpod: "riverpod",
  STOMP: "stomp",
  SignalR: "signalr",
  SSE: "sse",
  "Module Federation": "federation",
  Frontend: "frontend",
  Backend: "backend",
};

/** A project's stack. Dark logos need the light tile to show up on rock. */
export function TechList({ tech }: { tech: string[] }) {
  return (
    <div className="tech" role="list" aria-label="Built with">
      {tech.map((t) => (
        <span key={t} role="listitem">
          <i aria-hidden="true">
            <ToolIcon icon={TECH_ICON[t]!} />
          </i>
          {t}
        </span>
      ))}
    </div>
  );
}

export function ToolIcon({ icon }: { icon: string }) {
  const drawn = DRAWN[icon];
  if (!drawn) return <img src={`./icons/${icon}.svg`} width={36} height={36} loading="lazy" alt="" />;
  const [Icon, colour] = drawn;
  return <Icon color={colour} fill={colour} fillOpacity={0.16} strokeWidth={2} aria-hidden="true" />;
}
