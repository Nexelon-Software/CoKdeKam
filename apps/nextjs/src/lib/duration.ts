export function roundToDecimals(value: number, decimals: number) {
  const factor = 10 ** decimals;
  return Math.round(value * factor) / factor;
}

export function durationSecToMinutes(
  durationSec: string | number | null | undefined,
) {
  if (durationSec === null || durationSec === undefined) return null;
  const n =
    typeof durationSec === "number"
      ? durationSec
      : Number.parseFloat(durationSec);
  if (!Number.isFinite(n) || n <= 0) return null;
  return n / 60;
}

export function formatMinutes(
  minutes: number | null | undefined,
  decimals = 2,
) {
  if (minutes === null || minutes === undefined) return null;
  if (!Number.isFinite(minutes) || minutes <= 0) return null;
  const rounded = roundToDecimals(minutes, decimals);
  return rounded.toFixed(decimals);
}
