import type { Dayjs } from "dayjs";
/**
 * Parses a time string (HH:mm:ss format) and combines it with the date
 * from the provided Dayjs object ('now') to create a new specific time point.
 * * Milliseconds are reset to zero for accurate comparison.
 * * @param now - The reference Dayjs object (provides the calendar date).
 * @param hhmmss - The time string (e.g., "09:00:00"). Seconds (ss) are optional.
 * @returns A new Dayjs object set to the specified time on the reference date, or null.
 */
export declare const parseToday: (now: Dayjs, hhmmss?: string | null) => Dayjs | null;
/**
 * Creates the start and end boundary points (the 'time window') for the current day
 * based on input time strings.
 * * @param start - The start time string (e.g., "09:00:00").
 * @param end - The end time string (e.g., "17:00:00").
 * @returns An object containing the Dayjs objects for the start and end boundaries.
 */
export declare const buildWindow: (start?: string, end?: string) => {
    start: Dayjs | null;
    end: Dayjs | null;
};
/**
 * Checks if a specific time point ('now') falls within the specified time window boundaries.
 * * @param now - The time point to check (e.g., the current time).
 * @param start - The starting boundary of the window (Dayjs object).
 * @param end - The ending boundary of the window (Dayjs object).
 * @returns {boolean} True if now is greater than or equal to start AND less than or equal to end.
 */
export declare const inWindow: (now: Dayjs, start: Dayjs | null, end: Dayjs | null) => boolean;
