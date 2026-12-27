import type { NextRequest } from 'next/server';
import * as v from 'valibot';
import { getMasters, masterFiltersSchema } from '@/entities/catalog';

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const filters = v.safeParse(masterFiltersSchema, Object.fromEntries(params));

  if (!filters.success || params.size !== Object.keys(filters.output).length) {
    return Response.json({ error: 'Некорректные фильтры мастеров' }, { status: 400 });
  }

  return Response.json(await getMasters(filters.output));
}
