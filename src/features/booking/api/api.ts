import { ROUTE_PATH } from '@/app-layer/config/routes';
import type { TAvailability, TBookingRequest, TSelection } from '@/entities/booking';

export async function fetchAvailability(selection: TSelection, signal: AbortSignal) {
  const params = new URLSearchParams({ master: selection.masterId, date: selection.date });
  for (const id of selection.serviceIds) params.append('service', id);

  const response = await fetch(`${ROUTE_PATH.bookingSlots}?${params}`, { signal, cache: 'no-store' });
  if (!response.ok) {
    return { error: response.status === 401 ? 'auth' : 'unavailable' } as const;
  }

  const availability: TAvailability = await response.json();
  return { availability };
}

export async function submitBooking(request: TBookingRequest) {
  const response = await fetch(ROUTE_PATH.createBooking, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(request),
  });

  if (response.status === 409) return { error: 'conflict' } as const;
  if (response.status === 401) return { error: 'auth' } as const;
  if (!response.ok) return { error: 'request' } as const;

  const { id }: { id: string } = await response.json();
  return { id };
}
