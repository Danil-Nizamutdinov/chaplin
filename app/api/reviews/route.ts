import * as v from 'valibot';
import { reviewSchema } from '@/entities/review';
import { createReview } from '@/entities/review/server';
import { Role } from '@/entities/user';
import { getCurrentUser } from '@/entities/user/server';

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (user?.role !== Role.client) {
    return Response.json({ error: 'auth' }, { status: user ? 403 : 401 });
  }

  if (request.headers.get('content-type')?.split(';')[0] !== 'application/json') {
    return Response.json({ error: 'invalid' }, { status: 415 });
  }

  const data = v.safeParse(reviewSchema, await request.json().catch(() => null));
  if (!data.success) return Response.json({ error: 'invalid' }, { status: 400 });

  const created = await createReview(user.id, data.output);
  if (created === null) return Response.json({ error: 'unavailable' }, { status: 404 });
  if (!created) return Response.json({ error: 'duplicate' }, { status: 409 });

  return Response.json({ bookingId: data.output.bookingId }, { status: 201 });
}
