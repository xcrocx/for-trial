
export interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalMs: number;
  isUnlocked: boolean;
}

/**
 * Computes a quick countdown from `durationSeconds` (e.g. 9 seconds)
 * starting from when the page is opened.
 */
export function getQuickCountdown(
  startTimeMs: number,
  durationSeconds: number = 9,
  nowMs: number = Date.now(),
): CountdownParts {
  const targetMs = startTimeMs + durationSeconds * 1000;
  const diff = Math.max(0, targetMs - nowMs);

  const totalSeconds = Math.ceil(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    days,
    hours,
    minutes,
    seconds,
    totalMs: diff,
    isUnlocked: diff <= 0,
  };
}

/**
 * Computes remaining time until the IST target instant (Asia/Kolkata).
 * Since targetDateIso includes explicit `+05:30` offset (or UTC timestamp),
 * Date.parse yields the exact epoch ms independent of the visitor's device timezone.
 */
export function getISTCountdown(
  targetDateIso: string,
  nowMs: number = Date.now(),
): CountdownParts {
  const targetMs = new Date(targetDateIso).getTime();
  const diff = Math.max(0, targetMs - nowMs);

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    days,
    hours,
    minutes,
    seconds,
    totalMs: diff,
    isUnlocked: diff <= 0,
  };
}

/**
 * Formats the current clock in Asia/Kolkata (IST) for subtle display on the lock screen.
 */
export function formatCurrentIST(date: Date = new Date()): string {
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  }).format(date);
}