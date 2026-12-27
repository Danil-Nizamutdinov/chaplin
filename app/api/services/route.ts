import type { NextRequest } from 'next/server';
import * as v from 'valibot';
import { getServices, serviceFiltersSchema } from '@/entities/catalog';

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const filters = v.safeParse(serviceFiltersSchema, Object.fromEntries(params));

  if (!filters.success || params.size !== Object.keys(filters.output).length) {
    return Response.json({ error: 'Некорректные фильтры услуг' }, { status: 400 });
  }

  return Response.json(await getServices(filters.output));
}
