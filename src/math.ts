export const xAt = (t: number) => Math.PI * (2 * t - 1);
export function term(i: number, t: number) {
  const k = 2 * i + 1;
  return Math.sin(k * xAt(t)) / k;
}
export function sum(n: number, t: number) {
  let y = 0;
  for (let i = 0; i < n; i++) y += term(i, t);
  return y;
}
export const Y = (y: number) => 150 - 117 * y;
export const path = (fn: (t: number) => number) =>
  Array.from(
    { length: 901 },
    (_, i) => (i ? "L" : "M") + i + " " + Y(fn(i / 900)).toFixed(2),
  ).join("");
