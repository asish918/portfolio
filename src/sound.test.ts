import { expect, it } from "vitest";
import { render } from "./sound";

const RATE = 48000;
const energy = (s: Float32Array, from = 0, to = s.length) => s.slice(from, to).reduce((a, v) => a + v * v, 0);

/** Share of the energy between two frequencies, by plain DFT in 100 Hz steps. */
function share(s: Float32Array, lo: number, hi: number) {
  let inside = 0;
  let all = 0;
  for (let hz = 100; hz <= 12000; hz += 100) {
    let re = 0;
    let im = 0;
    for (let i = 0; i < s.length; i++) {
      re += s[i]! * Math.cos((2 * Math.PI * hz * i) / RATE);
      im += s[i]! * Math.sin((2 * Math.PI * hz * i) / RATE);
    }
    const p = re * re + im * im;
    all += p;
    if (hz >= lo && hz < hi) inside += p;
  }
  return inside / all;
}

it("is a clack, not a drum: bright, brief and never clipping", () => {
  for (const stroke of ["down", "up"] as const) {
    for (const wide of [false, true]) {
      const name = `${stroke} ${wide}`;
      // Every take is random, so judge the balance over several.
      const takes = Array.from({ length: 6 }, () => render(stroke, wide, RATE));
      const mean = (f: (s: Float32Array) => number) => takes.reduce((a, s) => a + f(s), 0) / takes.length;
      for (const s of takes) {
        expect(Math.max(...s.map(Math.abs)), name).toBeLessThanOrEqual(0.61);
        expect(energy(s, RATE * 0.05) / energy(s), name).toBeLessThan(0.01);
      }
      expect(mean((s) => share(s, 1000, 8000)), name).toBeGreaterThan(0.65);
      expect(mean((s) => share(s, 0, 250)), name).toBeLessThan(0.05);
    }
  }
});
