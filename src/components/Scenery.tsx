import { scatter } from "../scatter";

/** Rolling ridge line: the sum of two waves, drawn once at module load. */
function ridge(base: number, height: number, a: number, b: number) {
  let d = "M0 900";
  for (let x = 0; x <= 2400; x += 24) {
    const y = base - height * (0.6 * Math.sin(x / a + b) + 0.4 * Math.sin(x / (a * 0.43) + b * 3));
    d += `L${x} ${y.toFixed(1)}`;
  }
  return `${d}L2400 900Z`;
}
const RIDGES = [ridge(560, 90, 210, 1), ridge(660, 60, 150, 2.4), ridge(770, 44, 190, 4)];
const STARS = Array.from({ length: 80 }, (_, i) => ({
  x: Math.round(scatter(i) * 1600),
  y: Math.round(scatter(i + 300) * 480),
  r: 1 + Math.round(scatter(i + 600) * 14) / 10,
}));

/** The wallpaper: one landscape, one day. useScene sets which hour it is. */
export function Scenery() {
  return (
    <div className="scenery" data-scene="top" aria-hidden="true">
      <svg className="scenery__stars" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMin slice">
        {STARS.map((s, i) => (
          <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#fff" />
        ))}
      </svg>
      <div className="scenery__orb" />
      <svg className="scenery__clouds" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMin slice">
        {[
          [120, 190, 1],
          [760, 110, 0.7],
          [1240, 230, 1.15],
        ].map(([x, y, s]) => (
          <path key={x} transform={`translate(${x} ${y}) scale(${s})`} d="M20 60a28 28 0 0 1 6-55 44 44 0 0 1 82-6 32 32 0 0 1 48 22 20 20 0 0 1-2 39z" fill="#fff" />
        ))}
      </svg>
      {RIDGES.map((d, i) => (
        <svg key={i} className="scenery__ridge" data-depth={i} viewBox="0 0 2400 900" preserveAspectRatio="none">
          <path d={d} />
        </svg>
      ))}
      <div className="shade" />
    </div>
  );
}
