import * as v from 'valibot';
import { bookingSchema, createBooking } from '@/entities/booking/server';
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

  const data = v.safeParse(bookingSchema, await request.json().catch(() => null));
  if (!data.success) return Response.json({ error: 'invalid' }, { status: 400 });

  const id = await createBooking(user.id, data.output);
  if (!id) return Response.json({ error: 'conflict' }, { status: 409 });

  return Response.json({ id }, { status: 201 });
}
