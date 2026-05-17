/**
 * Format an audio duration (in seconds) into a compact, user-facing string.
 *
 * Rules:
 * - invalid/empty -> "--"
 * - < 60s -> "<1 min"
 * - < 60min -> "{N} min" (ceil-to-minute)
 * - >= 60min -> "{H}h" or "{H}h {MM}m"
 */
export function formatDuration(durationSec: unknown): string {
  const n = Number(durationSec);
  if (!Number.isFinite(n) || n <= 0) return "--";

  const sec = Math.max(0, n);
  if (sec < 60) return "<1 min";

  const totalMinutes = Math.ceil(sec / 60);
  if (totalMinutes < 60) return `${totalMinutes} min`;

  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  if (minutes === 0) return `${hours}h`;

  return `${hours}h ${String(minutes).padStart(2, "0")}m`;
}
