import * as v from 'valibot';
import { completeVisit, completeVisitSchema } from '@/entities/booking/server';
import { Role } from '@/entities/user';
import { getCurrentUser } from '@/entities/user/server';

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (user?.role !== Role.master || !user.masterId) {
    return Response.json({ error: 'auth' }, { status: user ? 403 : 401 });
  }

  if (request.headers.get('content-type')?.split(';')[0] !== 'application/json') {
    return Response.json({ error: 'invalid' }, { status: 415 });
  }

  const data = v.safeParse(completeVisitSchema, await request.json().catch(() => null));
  if (!data.success) return Response.json({ error: 'invalid' }, { status: 400 });

  const completed = await completeVisit(user.masterId, data.output.bookingId);
  if (!completed) return Response.json({ error: 'unavailable' }, { status: 409 });

  return new Response(null, { status: 204 });
}
