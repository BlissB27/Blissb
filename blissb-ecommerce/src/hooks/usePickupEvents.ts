"use client";

import { useEffect, useState } from "react";
import type { PickupEvent } from "@/lib/pickupEvents";

let cache: PickupEvent[] | null = null;
let pending: Promise<PickupEvent[]> | null = null;

function load(): Promise<PickupEvent[]> {
  if (cache) return Promise.resolve(cache);
  if (!pending) {
    pending = fetch("/api/pickup-events")
      .then((r) => (r.ok ? r.json() : []))
      .then((d) => (cache = Array.isArray(d) ? d : []))
      .catch(() => (cache = []));
  }
  return pending;
}

// Upcoming events that offer pickup. Best-effort: [] until loaded or if the request fails.
export function usePickupEvents(): PickupEvent[] {
  const [events, setEvents] = useState<PickupEvent[]>(cache ?? []);
  useEffect(() => {
    let alive = true;
    load().then((e) => alive && setEvents(e));
    return () => {
      alive = false;
    };
  }, []);
  return events;
}
