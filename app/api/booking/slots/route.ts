import type { NextRequest } from 'next/server';
import * as v from 'valibot';
import { getAvailability, selectionSchema } from '@/entities/booking/server';
import { Role } from '@/entities/user';
import { getCurrentUser } from '@/entities/user/server';

export async function GET(request: NextRequest) {
  const user = await getCurrentUser();
  if (user?.role !== Role.client) {
    return Response.json({ error: 'auth' }, { status: user ? 403 : 401 });
  }

  const params = request.nextUrl.searchParams;
  const selection = v.safeParse(selectionSchema, {
    masterId: params.get('master'),
    serviceIds: params.getAll('service'),
    date: params.get('date'),
  });

  if (!selection.success || params.size !== selection.output.serviceIds.length + 2) {
    return Response.json({ error: 'invalid' }, { status: 400 });
  }

  const availability = await getAvailability(user.id, selection.output);
  if (!availability) return Response.json({ error: 'unavailable' }, { status: 409 });

  return Response.json(availability, { headers: { 'Cache-Control': 'private, no-store' } });
}
