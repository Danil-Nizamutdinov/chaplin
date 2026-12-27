import * as v from 'valibot';
import { getMaster, catalogIdSchema } from '@/entities/catalog';

export async function GET(_request: Request, { params }: RouteContext<'/api/masters/[id]'>) {
  const { id } = await params;
  if (!v.is(catalogIdSchema, id)) {
    return Response.json({ error: 'Некорректный идентификатор мастера' }, { status: 400 });
  }

  const master = await getMaster(id);
  if (!master) {
    return Response.json({ error: 'Мастер не найден' }, { status: 404 });
  }

  return Response.json(master);
}
