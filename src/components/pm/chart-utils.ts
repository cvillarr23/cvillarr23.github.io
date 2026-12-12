export const W = 480;
export const H = 260;
export const PAD = { top: 12, right: 16, bottom: 34, left: 40 };

export const plotW = W - PAD.left - PAD.right;
export const plotH = H - PAD.top - PAD.bottom;

/** Round a max value up to a "nice" axis ceiling and return evenly spaced ticks. */
export function niceTicks(max: number, count = 4): number[] {
  const raw = Math.max(max, 1) / count;
  const mag = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 5, 10].map((m) => m * mag).find((s) => s >= raw) ?? raw;
  return Array.from({ length: count + 1 }, (_, i) => i * step);
}

export const yScale = (v: number, top: number) => PAD.top + plotH - (v / top) * plotH;

/** x position for point i of n, spread across the plot (points centred in n slots). */
export const xSlot = (i: number, n: number) => PAD.left + ((i + 0.5) / n) * plotW;

export function linePath(values: number[], top: number): string {
  return values
    .map((v, i) => `${i === 0 ? 'M' : 'L'}${xSlot(i, values.length).toFixed(1)},${yScale(v, top).toFixed(1)}`)
    .join(' ');
}

/** Closed area between an upper and a lower series, for shading the gap. */
export function bandPath(upper: number[], lower: number[], top: number): string {
  const n = upper.length;
  const fwd = upper.map((v, i) => `${i === 0 ? 'M' : 'L'}${xSlot(i, n).toFixed(1)},${yScale(v, top).toFixed(1)}`);
  const back = lower
    .map((v, i) => `L${xSlot(i, n).toFixed(1)},${yScale(v, top).toFixed(1)}`)
    .reverse();
  return [...fwd, ...back, 'Z'].join(' ');
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** "2026-08-10" -> "Aug 10" */
export function formatWeek(iso: string): string {
  const [, m, d] = iso.split('-').map(Number);
  return `${MONTHS[m - 1]} ${d}`;
}

export function formatDate(iso: string): string {
  const [y, m, d] = iso.slice(0, 10).split('-').map(Number);
  return `${MONTHS[m - 1]} ${d}, ${y}`;
}

/** Days -> "14 hours" below one day, otherwise "1.2 days". */
export function formatDuration(days: number | null): string {
  if (days === null) return 'n/a';
  if (days < 1) return `${Math.round(days * 24)} hours`;
  return `${days.toFixed(1)} days`;
}
