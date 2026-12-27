import { ROUTE_PATH } from '@/app-layer/config/routes';
import type { TReview } from '@/entities/review';

export function submitReview(data: TReview) {
  return fetch(ROUTE_PATH.createReview, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
}
