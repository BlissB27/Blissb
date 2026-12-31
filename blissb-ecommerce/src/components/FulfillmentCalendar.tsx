"use client";

import type { FulfillmentWindow } from "@/lib/deliverySchedule";

type Props = {
  title: string;
  windows: FulfillmentWindow[];
  selectedDate: string;
  onSelect: (dateISO: string) => void;
  /** Dates that have an event pickup option — marked with a small dot. */
  eventDates?: Set<string>;
  /** Overrides the time shown under the strip (e.g. when pickup is at an event). */
  windowOverride?: string;
};

const utcNoon = (iso: string) => new Date(`${iso}T12:00:00Z`);
const fmt = (iso: string, opts: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-US", { timeZone: "UTC", ...opts }).format(utcNoon(iso));

// Food-ordering style date picker: a swipeable row of date cards, earliest first.
// Not a month grid — the customer just taps the day they want.
export function FulfillmentCalendar({ title, windows, selectedDate, onSelect, eventDates, windowOverride }: Props) {
  if (windows.length === 0) return null;
  const options = windows.slice(0, 14);
  const selected = options.find((w) => w.date === selectedDate) ?? options[0];

  return (
    <div className="space-y-3">
      <p className="text-xs uppercase tracking-wide text-brand-muted">{title}</p>

      <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 snap-x [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {options.map((w) => {
          const isSelected = selected.date === w.date;
          return (
            <button
              key={w.date}
              type="button"
              onClick={() => onSelect(w.date)}
              aria-pressed={isSelected}
              className={`flex w-[72px] flex-shrink-0 snap-start flex-col items-center rounded-2xl border px-2 py-3 transition-colors duration-200 ${
                isSelected
                  ? "border-brand-brown bg-brand-brown text-white shadow-sm"
                  : "border-brand-border bg-white text-brand-text hover:border-brand-brown/50"
              }`}
            >
              <span className={`text-[11px] font-medium uppercase tracking-wide ${isSelected ? "text-white/80" : "text-brand-muted"}`}>
                {w.isToday ? "Today" : fmt(w.date, { weekday: "short" })}
              </span>
              <span className="text-xl font-semibold leading-tight">{fmt(w.date, { day: "numeric" })}</span>
              <span className={`text-[11px] ${isSelected ? "text-white/80" : "text-brand-muted"}`}>{fmt(w.date, { month: "short" })}</span>
              {eventDates?.has(w.date) && (
                <span className={`mt-1 h-1.5 w-1.5 rounded-full ${isSelected ? "bg-white" : "bg-brand-brown"}`} aria-label="Event pickup available" />
              )}
            </button>
          );
        })}
      </div>

      {eventDates && eventDates.size > 0 && (
        <p className="flex items-center gap-1.5 text-xs text-brand-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-brown" /> Pickup at one of our events available
        </p>
      )}

      <p className="text-sm font-medium text-brand-text">
        {fmt(selected.date, { weekday: "long", month: "long", day: "numeric" })}, {windowOverride ?? selected.window}
      </p>
    </div>
  );
}
