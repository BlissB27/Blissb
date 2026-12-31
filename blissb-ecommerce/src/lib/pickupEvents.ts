// Pickup at one of the owner's events (Strapi "Event"). On an event day, customers can
// choose to pick up at the event, at the event's time, instead of at the bakery.
import { BAKERY_TIMEZONE } from "@/lib/bakeryLocation";
import type { EventItem } from "@/services/events";

export type PickupEvent = {
  id: string;
  title: string;
  location: string;
  /** YYYY-MM-DD in the bakery's local calendar */
  date: string;
  /** e.g. "9:00 AM - 11:00 AM", or "Starting 9:00 AM" when no end time is set */
  window: string;
  /** Single line stored on the order, e.g. "Suwanee Farmers Market, Town Center on Main" */
  label: string;
};

function localParts(d: Date) {
  const f = new Intl.DateTimeFormat("en-CA", {
    timeZone: BAKERY_TIMEZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  return f.format(d); // en-CA -> YYYY-MM-DD
}

function clock(d: Date) {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: BAKERY_TIMEZONE,
    hour: "numeric",
    minute: "2-digit",
  }).format(d);
}

function clockFromTimeString(t: string) {
  const [h, m] = t.split(":").map((n) => parseInt(n, 10));
  if (Number.isNaN(h)) return "";
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${hour12}:${String(m || 0).padStart(2, "0")} ${h >= 12 ? "PM" : "AM"}`;
}

export function pickupLabel(title: string, location: string) {
  return location ? `${title}, ${location}` : title;
}

// Events from tomorrow onward that have a date and offer pickup. Same-day event
// pickup is not offered (orders need to be baked and packed ahead of the event).
export function toPickupEvents(events: EventItem[], now: Date = new Date()): PickupEvent[] {
  const today = localParts(now);
  const out: PickupEvent[] = [];
  for (const e of events) {
    if (!e.date || e.pickupAtEvent === false) continue;
    const start = new Date(e.date);
    if (Number.isNaN(start.getTime())) continue;
    const date = localParts(start);
    if (date <= today) continue;
    const end = e.endTime ? clockFromTimeString(e.endTime) : "";
    const location = e.location ?? "";
    out.push({
      id: e.id,
      title: e.title,
      location,
      date,
      window: end ? `${clock(start)} - ${end}` : `Starting ${clock(start)}`,
      label: pickupLabel(e.title, location),
    });
  }
  return out.sort((a, b) => a.date.localeCompare(b.date));
}

export type ResolvedPickup =
  | { kind: "bakery"; date: string; window: string; label: "" }
  | { kind: "event"; date: string; window: string; label: string; event: PickupEvent };

// Decides what the customer's pickup actually is, given their chosen date/event and what's open.
export function resolvePickup(
  bakery: { date: string; window: string },
  pickupDate: string | null,
  pickupEventId: string | null,
  bakeryDates: Set<string>,
  events: PickupEvent[]
): ResolvedPickup {
  if (pickupDate) {
    const onDate = events.filter((e) => e.date === pickupDate);
    const chosen = onDate.find((e) => e.id === pickupEventId);
    const bakeryOpen = bakeryDates.has(pickupDate);
    if (chosen && (bakeryOpen || onDate.length > 0)) {
      return { kind: "event", date: chosen.date, window: chosen.window, label: chosen.label, event: chosen };
    }
    if (!bakeryOpen && onDate.length > 0) {
      const e = onDate[0];
      return { kind: "event", date: e.date, window: e.window, label: e.label, event: e };
    }
  }
  return { kind: "bakery", date: bakery.date, window: bakery.window, label: "" };
}
