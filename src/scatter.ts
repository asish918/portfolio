/** Repeatable randomness in 0..1, so the server and the browser draw the same scenery. */
export const scatter = (n: number) => {
  const v = Math.sin(n * 127.1) * 43758.5453;
  return v - Math.floor(v);
};
