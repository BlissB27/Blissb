// Temporary closure for online orders. The site stays browsable, but checkout is
// blocked (UI and server) until CLOSED_UNTIL, then reopens by itself.
// Closed Dec 31, 2026 and Jan 1, 2027; reopens Jan 2, 2027 at 12:00 AM Eastern.
const CLOSED_FROM = Date.parse("2026-12-31T00:00:00-05:00");
const CLOSED_UNTIL = Date.parse("2027-01-02T00:00:00-05:00");

export const STORE_CLOSED_MESSAGE =
  "We're closed for the New Year holiday on December 31 and January 1. Feel free to browse. Online orders reopen January 2.";

export function isStoreClosed(now: number = Date.now()): boolean {
  return now >= CLOSED_FROM && now < CLOSED_UNTIL;
}
