import { ROUTE_PATH } from '@/app-layer/config/routes';

export function completeVisit(bookingId: string) {
  return fetch(ROUTE_PATH.completeVisit, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ bookingId }),
  });
}
