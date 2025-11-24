import dayjs from "dayjs";
import type { Dayjs } from "dayjs";

/**
 * Parses a time string (HH:mm:ss format) and combines it with the date
 * from the provided Dayjs object ('now') to create a new specific time point.
 * * Milliseconds are reset to zero for accurate comparison.
 * * @param now - The reference Dayjs object (provides the calendar date).
 * @param hhmmss - The time string (e.g., "09:00:00"). Seconds (ss) are optional.
 * @returns A new Dayjs object set to the specified time on the reference date, or null.
 */
export const parseToday = (
  now: Dayjs,
  hhmmss?: string | null
): Dayjs | null => {
  if (!hhmmss) return null;

  // Safely extract hours, minutes, and seconds (defaults seconds to 0 if missing)
  const [hh, mm, ss] = [
    Number(hhmmss.slice(0, 2)),
    Number(hhmmss.slice(3, 5)),
    Number(hhmmss.slice(6, 8) || 0),
  ];

  // Set the time on the provided Dayjs object and reset milliseconds for accuracy
  return now
    .set("hour", hh)
    .set("minute", mm)
    .set("second", ss)
    .set("millisecond", 0);
};

// ------------------------------------------------------------------

/**
 * Creates the start and end boundary points (the 'time window') for the current day
 * based on input time strings.
 * * @param start - The start time string (e.g., "09:00:00").
 * @param end - The end time string (e.g., "17:00:00").
 * @returns An object containing the Dayjs objects for the start and end boundaries.
 */
export const buildWindow = (
  start?: string,
  end?: string
): { start: Dayjs | null; end: Dayjs | null } => {
  // Note: Calling dayjs() here establishes a fixed 'now' for this function's scope,
  // which is used to define the calendar day for the window.
  const now = dayjs();
  return {
    start: parseToday(now, start),
    end: parseToday(now, end),
  };
};

// ------------------------------------------------------------------

/**
 * Checks if a specific time point ('now') falls within the specified time window boundaries.
 * * @param now - The time point to check (e.g., the current time).
 * @param start - The starting boundary of the window (Dayjs object).
 * @param end - The ending boundary of the window (Dayjs object).
 * @returns {boolean} True if now is greater than or equal to start AND less than or equal to end.
 */
export const inWindow = (
  now: Dayjs,
  start: Dayjs | null,
  end: Dayjs | null
): boolean => {
  // If either boundary is invalid (null), the window is not open.
  if (!start || !end) return false;

  // Get the timestamp value (in milliseconds) for comparison.
  const t = now.valueOf();

  // Check if start_ms <= t_ms <= end_ms
  return t >= start.valueOf() && t <= end.valueOf();
};
