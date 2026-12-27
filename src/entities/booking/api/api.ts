import 'server-only';
import { BookingStatus } from '@/generated/prisma/enums';
import type { Prisma } from '@/generated/prisma/client';
import { addDays, dayStart, formatScheduleDate, formatTime, getDay } from '@/shared/lib/date';
import { prisma } from '@/shared/lib/prisma';
import type { TBookingRequest, TSelection } from '../model/schema';
import { getFreeSlots } from '../model/slots';

const getBonusPoints = (totalPrice: number) => Math.floor(totalPrice * 0.05);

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
    bonusPoints: getBonusPoints(totalPrice),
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

const summarySelect = {
  master: { select: { name: true, category: { select: { name: true } } } },
  startsAt: true,
  endsAt: true,
  totalPrice: true,
  items: {
    orderBy: { position: 'asc' },
    select: { serviceId: true, name: true, price: true, durationMinutes: true },
  },
} satisfies Prisma.BookingSelect;

function toSummary(visit: Prisma.BookingGetPayload<{ select: typeof summarySelect }>) {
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

export async function getClientBooking(id: string, clientId: string) {
  const visit = await prisma.booking.findFirst({ where: { id, clientId }, select: summarySelect });
  return visit ? toSummary(visit) : null;
}

export async function getClientVisits(clientId: string, history: boolean) {
  const now = new Date();
  const { bonusAccount, bookings } = await prisma.user.findUniqueOrThrow({
    where: { id: clientId },
    select: {
      bonusAccount: { select: { balance: true } },
      bookings: {
        where: history
          ? { OR: [{ status: BookingStatus.completed }, { endsAt: { lte: now } }] }
          : { status: BookingStatus.confirmed, endsAt: { gt: now } },
        orderBy: { startsAt: history ? 'desc' : 'asc' },
        select: {
          ...summarySelect,
          id: true,
          status: true,
          bonusPoints: true,
          review: { select: { bookingId: true } },
        },
      },
    },
  });

  return {
    balance: bonusAccount?.balance ?? 0,
    visits: bookings.map(visit => ({
      ...toSummary(visit),
      id: visit.id,
      completed: visit.status === BookingStatus.completed,
      bonusPoints: visit.bonusPoints,
      reviewed: Boolean(visit.review),
    })),
  };
}

const getScheduleRange = (date: string) => ({
  gte: dayStart(date),
  lt: dayStart(addDays(date, 1)),
});

export async function getMasterSchedule(masterId: string) {
  const date = getDay();
  const master = await prisma.master.findUniqueOrThrow({
    where: { id: masterId, isActive: true },
    select: {
      name: true,
      bookings: {
        where: { startsAt: getScheduleRange(date) },
        orderBy: { startsAt: 'asc' },
        select: {
          id: true,
          startsAt: true,
          status: true,
          contactName: true,
          client: { select: { name: true } },
          items: { orderBy: { position: 'asc' }, select: { name: true } },
        },
      },
    },
  });

  return {
    master: master.name,
    date: formatScheduleDate(date),
    visits: master.bookings.map(booking => ({
      id: booking.id,
      time: formatTime(booking.startsAt.toISOString()),
      client: booking.contactName ?? booking.client.name,
      service: booking.items.map(item => item.name).join(', '),
      status: booking.status,
    })),
  };
}

export async function completeVisit(masterId: string, bookingId: string) {
  return prisma.$transaction(async (db) => {
    const visit = await db.booking.findFirst({
      where: { id: bookingId, masterId, startsAt: getScheduleRange(getDay()) },
      select: { clientId: true, totalPrice: true },
    });
    if (!visit) return false;

    const bonusPoints = getBonusPoints(visit.totalPrice);
    const { count } = await db.booking.updateMany({
      where: { id: bookingId, masterId, status: BookingStatus.confirmed, bonusPoints: null },
      data: { status: BookingStatus.completed, bonusPoints },
    });
    if (!count) return false;

    await db.bonusAccount.upsert({
      where: { userId: visit.clientId },
      create: { userId: visit.clientId, balance: bonusPoints },
      update: { balance: { increment: bonusPoints } },
    });
    return true;
  });
}
