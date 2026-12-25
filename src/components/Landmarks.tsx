import type { ReactNode } from "react";

const INK = "#12342a";

/** Width and height of each drawing. */
export const SIZE: Record<string, readonly [number, number]> = {
  "agent-harness": [200, 200],
  "performance-management": [260, 260],
  mentoring: [220, 110],
  "pilot-scheduler": [330, 190],
  "real-time-events": [270, 210],
  "talent-acquisition": [230, 170],
  "telecom-charging": [160, 260],
  "performance-assessment": [180, 270],
  "hotel-booking": [250, 220],
};

/** Each project as a place. The bottom edge of every drawing is the ground. */
export const ART: Record<string, ReactNode> = {
  // A hotel, with rooms being booked.
  "hotel-booking": (
    <>
      <path d="M20 220V92h70v128z" fill="#ff9aa8" />
      <path d="M160 220V112h72v108z" fill="#ef8596" />
      <path d="M78 220V44h94v176z" fill="#fbfaf3" />
      <path d="M70 34h110v14H70z" fill="#cf6374" />
      <path d="M14 82h76v12H14zM160 102h78v12h-78z" fill="#cf6374" />
      <g className="windows" fill="#f9c846">
        {[92, 118, 144].flatMap((x) => [62, 92, 122, 152].map((y) => <rect key={`${x}${y}`} x={x} y={y} width="16" height="20" rx="2" />))}
        {[32, 60].flatMap((x) => [108, 140, 172].map((y) => <rect key={`${x}${y}`} x={x} y={y} width="16" height="20" rx="2" />))}
        {[174, 202].flatMap((x) => [128, 160, 190].map((y) => <rect key={`${x}${y}`} x={x} y={y} width="16" height="18" rx="2" />))}
      </g>
      <path d="M112 220v-34a13 13 0 0 1 26 0v34z" fill={INK} />
      <path d="M90 4h70v27H90z" fill={INK} />
      <text x="125" y="23.5" textAnchor="middle" fontSize="15" fontWeight="800" letterSpacing="1" fill="#f9c846">HOTEL</text>
    </>
  ),
  // Going serverless: the server rack is leaving the ground.
  "performance-assessment": (
    <g className="bob">
      <path d="M90 6c46 0 76 32 76 72 0 36-34 62-52 82H66C48 140 14 114 14 78 14 38 44 6 90 6z" fill="#f9c846" />
      <path d="M90 6c20 0 34 32 34 72 0 36-12 62-18 82H74c-6-20-18-46-18-82C56 38 70 6 90 6z" fill="#fbfaf3" />
      <path d="M90 6c7 0 12 32 12 72 0 36-4 62-6 82H84c-2-20-6-46-6-82 0-40 5-72 12-72z" fill="#ff9aa8" />
      <path d="M68 160l4 30M112 160l-4 30" stroke={INK} strokeWidth="3" />
      <rect x="64" y="188" width="52" height="58" rx="6" fill={INK} />
      {[198, 213, 228].map((y) => (
        <g key={y}>
          <rect x="70" y={y} width="40" height="10" rx="2" fill="#2f8d6b" />
          <circle className="blink" cx="103" cy={y + 5} r="2.5" fill="#f9c846" />
        </g>
      ))}
    </g>
  ),
  // A telecom mast, sampling its own latency.
  "telecom-charging": (
    <>
      <path d="M80 60 44 260M80 60l36 200M72 104h16M64 148h32M56 192h48M49 232h62M72 104l24 44-40 44 55 40M88 104l-24 44 40 44-55 40" stroke="#c23b3b" strokeWidth="6" fill="none" strokeLinejoin="round" />
      <path d="M80 26v40" stroke={INK} strokeWidth="6" />
      <circle cx="80" cy="24" r="8" fill="#f9c846" />
      <g className="waves" fill="none" stroke="#fbfaf3" strokeWidth="5" strokeLinecap="round">
        <path d="M58 40a28 28 0 0 1 0-32M102 40a28 28 0 0 0 0-32" />
        <path d="M42 50a48 48 0 0 1 0-52M118 50a48 48 0 0 0 0-52" />
      </g>
      <path d="M112 260v-46h40v46z" fill="#fbfaf3" />
      <path d="M106 206h52v10h-52z" fill={INK} />
      <path d="M120 226h24v12h-24z" fill="#2f8d6b" />
    </>
  ),
  // A hiring booth with its queue ticket board.
  "talent-acquisition": (
    <>
      <path d="M22 170V64h186v106z" fill="#fbfaf3" />
      <path d="M36 82h100v52H36z" fill={INK} />
      <path d="M12 40h206l-10 30H22z" fill="#1f6b50" />
      {[46, 104, 162].map((x) => <path key={x} d={`M${x} 40h28l-2 30h-28z`} fill="#fbfaf3" />)}
      <circle cx="68" cy="112" r="11" fill="#ff9aa8" />
      <path d="M50 134a18 14 0 0 1 36 0z" fill="#f9c846" />
      <circle cx="106" cy="112" r="11" fill="#d9955f" />
      <path d="M88 134a18 14 0 0 1 36 0z" fill="#2f8d6b" />
      <path d="M28 134h116v10H28z" fill="#c9951b" />
      <path d="M156 88h40v82h-40z" fill="#1f6b50" />
      <circle cx="188" cy="130" r="3" fill="#f9c846" />
      <path d="M62 6h106v28H62z" fill="#f9c846" />
      <text x="115" y="26" textAnchor="middle" fontSize="16" fontWeight="800" fill={INK}>HIRING</text>
    </>
  ),
  // Stream processing, the old way: a mill on a river that never stops.
  "real-time-events": (
    <>
      <path d="M112 210V92h126v118z" fill="#fbfaf3" />
      <path d="M98 98 175 30l77 68z" fill="#8b4a4a" />
      <path d="M190 210v-52h30v52z" fill="#8b4a4a" />
      <path d="M150 112h26v26h-26zM196 112h26v26h-26z" fill="#f9c846" />
      <path d="M0 190h270v20H0z" fill="#3a8fd0" />
      <path className="flow" d="M-40 198q10-8 20 0t20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0" fill="none" stroke="#bfe6fb" strokeWidth="4" />
      <g className="wheel">
        <circle cx="78" cy="138" r="54" fill="none" stroke="#7a4a2a" strokeWidth="9" />
        {[0, 45, 90, 135].map((a) => (
          <path key={a} d="M78 78v120" stroke="#7a4a2a" strokeWidth="7" transform={`rotate(${a} 78 138)`} />
        ))}
        {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
          <path key={a} d="M66 76h24v10H66z" fill="#a86a3e" transform={`rotate(${a} 78 138)`} />
        ))}
        <circle cx="78" cy="138" r="10" fill={INK} />
      </g>
    </>
  ),
  // An airfield: control tower, windsock and something always taking off.
  "pilot-scheduler": (
    <>
      <path d="M0 182h330v8H0z" fill={INK} />
      <path d="M20 186h290" stroke="#fbfaf3" strokeWidth="2" strokeDasharray="18 12" />
      <path d="M42 182 50 84h44l8 98z" fill="#fbfaf3" />
      <path d="M28 46h88l-12 40H40z" fill="#3a8fd0" />
      <path d="M22 34h100v14H22z" fill="#c23b3b" />
      <path d="M72 6v30" stroke={INK} strokeWidth="4" />
      <circle className="blink" cx="72" cy="8" r="5" fill="#f9c846" />
      <path d="M296 182V88" stroke={INK} strokeWidth="5" />
      <path className="sway" d="M296 90l-44 6v14l44 8z" fill="#f28a3c" />
      <g className="plane">
        <path d="M134 150q0-12 16-12h66q18 0 22 14-4 10-22 10h-66q-10 0-16-12z" fill="#fbfaf3" />
        <path d="M134 150l-10-28h16l14 18z" fill="#ff9aa8" />
        <path d="M172 154l-14 18h16l26-18z" fill="#cf6374" />
        <path d="M212 140q12 0 16 8h-16z" fill="#3a8fd0" />
      </g>
    </>
  ),
  // Infrastructure as blocks, swapped one at a time without anything falling.
  "performance-management": (
    <>
      <path d="M46 260V30h20v230z" fill="#f9c846" />
      <path d="M46 60l20 26-20 26 20 26-20 26 20 26-20 26 20 26" fill="none" stroke="#c9951b" strokeWidth="5" />
      <path d="M12 30h232v14H12z" fill="#f9c846" />
      <path d="M56 6 12 30M56 6l130 24" stroke={INK} strokeWidth="4" />
      <path d="M8 36h26v28H8z" fill={INK} />
      <path d="M68 40h24v26H68z" fill={INK} />
      <path d="M110 260v-44h44v44z" fill="#2f8d6b" />
      <path d="M158 260v-44h44v44z" fill="#ff9aa8" />
      <path d="M206 260v-44h44v44z" fill="#3a8fd0" />
      <path d="M134 212v-44h44v44z" fill="#fbfaf3" />
      <g className="hook">
        <path d="M206 44v72" stroke={INK} strokeWidth="4" />
        <path d="M184 116h44v44h-44z" fill="#f28a3c" />
      </g>
    </>
  ),
  // Small keycaps round a fire, listening.
  mentoring: (
    <>
      <path d="M86 106l48-14M86 92l48 14" stroke="#7a4a2a" strokeWidth="9" strokeLinecap="round" />
      <path className="flame" d="M110 28q26 28 22 48a22 20 0 0 1-44 0q0-14 10-22 0 10 6 12 2-22 6-38z" fill="#f28a3c" />
      <path className="flame" d="M110 58q12 14 10 24a10 9 0 0 1-20 0q2-10 10-24z" fill="#f9c846" />
      {[
        [10, "#ff9aa8", "#cf6374"],
        [46, "#fbfaf3", "#cbcfc0"],
        [146, "#2f8d6b", "#1b5a43"],
        [182, "#f9c846", "#c9951b"],
      ].map(([x, face, side], i) => (
        <g key={x} className="nod" style={{ animationDelay: `${i * -430}ms` }}>
          <rect x={x} y="78" width="30" height="32" rx="6" fill={side as string} />
          <rect x={Number(x) + 3} y="79" width="24" height="23" rx="4" fill={face as string} />
          <circle cx={Number(x) + 11} cy="90" r="2.2" fill={INK} />
          <circle cx={Number(x) + 19} cy="90" r="2.2" fill={INK} />
        </g>
      ))}
    </>
  ),
  // A robot at its bench, waiting for a human to approve.
  "agent-harness": (
    <>
      <path d="M100 18V4" stroke={INK} strokeWidth="5" />
      <circle className="blink" cx="100" cy="6" r="6" fill="#f9c846" />
      <rect x="56" y="18" width="88" height="66" rx="16" fill="#fbfaf3" />
      <rect x="66" y="32" width="68" height="34" rx="10" fill={INK} />
      <g className="eyes" fill="#7df0c4">
        <circle cx="86" cy="49" r="7" />
        <circle cx="114" cy="49" r="7" />
      </g>
      <rect x="64" y="90" width="72" height="66" rx="12" fill="#ff9aa8" />
      <path d="M84 110h32v24H84z" fill="#cf6374" />
      <path className="wave" d="M136 104q26-4 30-34" fill="none" stroke="#fbfaf3" strokeWidth="13" strokeLinecap="round" />
      <path d="M64 104q-22 8-20 40" fill="none" stroke="#fbfaf3" strokeWidth="13" strokeLinecap="round" />
      <path d="M8 148h184v14H8z" fill="#7a4a2a" />
      <path d="M22 162h12v38H22zM166 162h12v38h-12z" fill="#7a4a2a" />
      <rect x="26" y="116" width="26" height="32" rx="4" fill="#3a8fd0" />
      <rect x="152" y="122" width="20" height="26" rx="4" fill="#f9c846" />
    </>
  ),
};

export function Landmark({ project }: { project: string }) {
  const [width, height] = SIZE[project]!;
  return (
    <svg className="landmark__art" viewBox={`0 0 ${width} ${height}`} aria-hidden="true">
      {ART[project]}
    </svg>
  );
}
