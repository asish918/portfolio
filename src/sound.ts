/** A clicky mechanical switch, built from what a real one does: parts knocking together, no musical note. */

export type Stroke = "down" | "up";

/** [frequency in Hz, how long it rings in ms, loudness] for each part that gets knocked. */
type Mode = readonly [number, number, number];
const SNAP: Mode[] = [[3400, 1.6, 0.7], [5200, 1.2, 1], [7900, 0.8, 0.7]];
const CAP: Mode[] = [[1250, 5, 0.55], [2150, 4, 1], [3300, 2.6, 0.8], [4700, 1.6, 0.5]];
const CASE: Mode[] = [[330, 7, 0.3], [590, 6, 0.4], [900, 5, 0.45]];

/** Adds one knock at `at` ms: a sub-millisecond burst of noise that sets each part ringing. */
function knock(out: Float32Array, rate: number, at: number, modes: Mode[], level: number, scale: number) {
  const start = Math.round((at / 1000) * rate);
  for (const [hz, ring, loud] of modes) {
    const w = (2 * Math.PI * hz * scale * (0.97 + Math.random() * 0.06)) / rate;
    const r = Math.exp(-1000 / (ring * rate));
    let y1 = 0;
    let y2 = 0;
    for (let i = start; i < out.length; i++) {
      const age = (i - start) / rate;
      const hit = age < 0.003 ? (Math.random() * 2 - 1) * Math.exp(-age / 0.0005) : 0;
      const y = hit * Math.sin(w) + 2 * r * Math.cos(w) * y1 - r * r * y2;
      y2 = y1;
      y1 = y;
      out[i]! += y * loud * level;
    }
  }
}

/** One keystroke as samples. Wide keys are deeper, and their stabiliser rattles. */
export function render(stroke: Stroke, wide: boolean, rate: number): Float32Array<ArrayBuffer> {
  const out = new Float32Array(Math.round(rate * 0.09));
  const scale = wide ? 0.8 : 1;
  if (stroke === "down") {
    // The switch snaps halfway down, then the key hits the plate.
    const bottom = 9 + Math.random() * 4;
    knock(out, rate, 0, SNAP, 0.55, 1);
    knock(out, rate, bottom, CAP, 1, scale);
    knock(out, rate, bottom, CASE, 0.6, scale);
    if (wide) knock(out, rate, bottom + 7, CAP, 0.3, 1.15);
  } else {
    knock(out, rate, 0, SNAP, 0.3, 1.1);
    knock(out, rate, 5, CAP, 0.7, scale * 1.18);
    knock(out, rate, 5, CASE, 0.2, scale * 1.18);
  }
  let peak = 0;
  for (const v of out) peak = Math.max(peak, Math.abs(v));
  const gain = (stroke === "down" ? 0.6 : 0.28) / peak;
  const fade = rate * 0.01;
  for (let i = 0; i < out.length; i++) out[i]! *= gain * Math.min(1, (out.length - 1 - i) / fade);
  return out;
}

let ctx: AudioContext | undefined;
const takes = new Map<string, AudioBuffer[]>();

export function clack(stroke: Stroke, wide = false) {
  ctx ??= new AudioContext();
  void ctx.resume();
  const name = `${stroke}${wide}`;
  let pool = takes.get(name);
  if (!pool) {
    // A few takes of each, so fast typing doesn't sound like one sample on repeat.
    pool = Array.from({ length: 6 }, () => {
      const samples = render(stroke, wide, ctx!.sampleRate);
      const buffer = ctx!.createBuffer(1, samples.length, ctx!.sampleRate);
      buffer.copyToChannel(samples, 0);
      return buffer;
    });
    takes.set(name, pool);
  }
  const source = new AudioBufferSourceNode(ctx, {
    buffer: pool[Math.floor(Math.random() * pool.length)]!,
    playbackRate: 0.96 + Math.random() * 0.08,
  });
  source.connect(new GainNode(ctx, { gain: 0.75 + Math.random() * 0.25 })).connect(ctx.destination);
  source.start();
}
