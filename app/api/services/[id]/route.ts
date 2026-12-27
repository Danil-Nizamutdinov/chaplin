import * as v from 'valibot';
import { getServices, catalogIdSchema } from '@/entities/catalog';

export async function GET(_request: Request, { params }: RouteContext<'/api/services/[id]'>) {
  const { id } = await params;
  if (!v.is(catalogIdSchema, id)) {
    return Response.json({ error: 'Некорректный идентификатор услуги' }, { status: 400 });
  }

  const [service] = await getServices({ id });
  if (!service) {
    return Response.json({ error: 'Услуга не найдена' }, { status: 404 });
  }

  return Response.json(service);
}
