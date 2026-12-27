import 'server-only';
import type { Prisma } from '@/generated/prisma/client';
import { prisma } from '@/shared/lib/prisma';
import { addDays, dayStart } from '../model/date';
import type { TBookingRequest, TSelection } from '../model/schema';
import { getFreeSlots } from '../model/slots';

export async function getBookingCatalog(masterId?: string, db: Prisma.TransactionClient = prisma) {
  const masters = await db.master.findMany({
    where: { id: masterId, isActive: true },
    orderBy: [{ position: 'asc' }, { id: 'asc' }],
    select: {
      id: true,
      name: true,
      photo: true,
      category: {
        select: {
          name: true,
          prices: {
            where: { service: { isActive: true, components: { none: { service: { isActive: false } } } } },
            orderBy: [{ service: { position: 'asc' } }, { serviceId: 'asc' }],
            select: {
              price: true,
              service: {
                select: {
                  id: true,
                  name: true,
                  durationMinutes: true,
                  components: { select: { serviceId: true } },
                },
              },
            },
          },
        },
      },
    },
  });

  return masters.filter(master => master.category.prices.length).map(({ category, ...master }) => ({
    ...master,
    category: category.name,
    services: category.prices.map(({ service, price }) => ({
      id: service.id,
      name: service.name,
      durationMinutes: service.durationMinutes,
      price,
      components: service.components.map(item => item.serviceId),
    })),
  }));
}

export async function getAvailability(
  clientId: string,
  { masterId, serviceIds, date }: TSelection,
  db: Prisma.TransactionClient = prisma,
) {
  const [master] = await getBookingCatalog(masterId, db);
  if (!master) return null;

  const services = master.services.filter(service => serviceIds.includes(service.id));
  const parts = services.flatMap(service => service.components.length ? service.components : [service.id]);
  if (services.length !== serviceIds.length || new Set(parts).size !== parts.length) return null;

  const items = services.map(({ id, name, price, durationMinutes }) => ({
    serviceId: id, name, price, durationMinutes,
  }));
  const totalPrice = items.reduce((sum, item) => sum + item.price, 0);
  const durationMinutes = items.reduce((sum, item) => sum + item.durationMinutes, 0);
  const from = dayStart(date);
  const until = dayStart(addDays(date, 1));
  const interval = { startsAt: { lt: until }, endsAt: { gt: from } };
  const select = { startsAt: true, endsAt: true };
  const [shifts, busy] = await Promise.all([
    db.workShift.findMany({ where: { masterId, ...interval }, select, orderBy: { startsAt: 'asc' } }),
    db.booking.findMany({ where: { OR: [{ masterId }, { clientId }], ...interval }, select }),
  ]);

  return {
    details: {
      master: { name: master.name, category: master.category },
      items,
      durationMinutes,
      totalPrice,
    },
    bonusPoints: Math.floor(totalPrice * 0.05),
    slots: getFreeSlots(shifts, busy, from, until, durationMinutes),
  };
}

export async function createBooking(clientId: string, request: TBookingRequest) {
  return prisma.$transaction(async (db) => {
    const offer = await getAvailability(clientId, request, db);
    if (!offer || !offer.slots.includes(request.startsAt)) return null;

    const { items, durationMinutes, totalPrice } = offer.details;
    if (totalPrice !== request.totalPrice || durationMinutes !== request.durationMinutes) return null;

    const id = crypto.randomUUID();
    const startsAt = new Date(request.startsAt);
    const result = await db.booking.createMany({
      skipDuplicates: true,
      data: [{
        id,
        clientId,
        masterId: request.masterId,
        startsAt,
        endsAt: new Date(startsAt.getTime() + durationMinutes * 60_000),
        totalPrice,
        contactName: request.name,
        phone: request.phone,
        email: request.email,
        comment: request.comment || null,
      }],
    });
    if (!result.count) return null;

    await db.bookingItem.createMany({
      data: items.map((item, position) => ({ ...item, bookingId: id, position })),
    });
    return id;
  });
}

export async function getClientBooking(id: string, clientId: string) {
  const visit = await prisma.booking.findFirst({
    where: { id, clientId },
    select: {
      master: { select: { name: true, category: { select: { name: true } } } },
      startsAt: true,
      endsAt: true,
      totalPrice: true,
      items: {
        orderBy: { position: 'asc' },
        select: { serviceId: true, name: true, price: true, durationMinutes: true },
      },
    },
  });
  if (!visit) return null;

  return {
    startsAt: visit.startsAt.toISOString(),
    details: {
      master: { name: visit.master.name, category: visit.master.category.name },
      items: visit.items,
      totalPrice: visit.totalPrice,
      durationMinutes: (visit.endsAt.getTime() - visit.startsAt.getTime()) / 60_000,
    },
  };
}
