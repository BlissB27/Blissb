// New Year holiday: the shop stays open for orders, but delivery and pickup dates
// start on January 2. The notice banner disappears by itself once that day arrives.
export const FIRST_FULFILLMENT_DATE = "2027-01-02";
const NOTICE_UNTIL = Date.parse("2027-01-02T00:00:00-05:00");

export const HOLIDAY_NOTICE =
  "Happy New Year! We're closed December 31 and January 1. Order now for delivery or pickup starting January 2.";

export function showHolidayNotice(now: number = Date.now()): boolean {
  return now < NOTICE_UNTIL;
}
