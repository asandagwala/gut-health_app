/*
  Small date helpers shared by Today, Diary and Plan.

  Dates are stored as "YYYY-MM-DD" text in the person's local time. We build that text by
  hand, because toISOString() uses UTC and would give the wrong day late at night in many
  time zones. Bonus: "YYYY-MM-DD" text sorts in date order, so dates compare as plain text.
*/

// A Date turned into "YYYY-MM-DD", local time.
export function toDateString(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

// Today's date as "YYYY-MM-DD".
export function todayString(): string {
  return toDateString(new Date());
}

// "YYYY-MM-DD" back into a Date at midnight, local time.
export function fromDateString(text: string): Date {
  return new Date(`${text}T00:00:00`);
}

// The date a number of days before (negative) or after (positive) the given one.
export function addDays(text: string, days: number): string {
  const date = fromDateString(text);
  date.setDate(date.getDate() + days);
  return toDateString(date);
}

// How many whole days from one date to another (0 if it's the same day).
export function daysBetween(from: string, to: string): number {
  return Math.round((fromDateString(to).getTime() - fromDateString(from).getTime()) / 86_400_000);
}

// "Fri 12 Dec", for labels.
export function shortDate(text: string): string {
  return fromDateString(text).toLocaleDateString("en-ZA", { weekday: "short", day: "numeric", month: "short" });
}

// "Today", "Yesterday", or the short date.
export function friendlyDate(text: string): string {
  const today = todayString();
  if (text === today) return "Today";
  if (text === addDays(today, -1)) return "Yesterday";
  return shortDate(text);
}
