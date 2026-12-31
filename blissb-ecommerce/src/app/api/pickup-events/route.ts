import { NextResponse } from 'next/server';
import { getAllEvents } from '@/services/events';
import { toPickupEvents } from '@/lib/pickupEvents';

export async function GET() {
  const events = await getAllEvents();
  return NextResponse.json(toPickupEvents(events));
}
