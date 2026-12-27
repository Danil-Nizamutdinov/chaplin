import 'server-only';
import { prisma } from '@/shared/lib/prisma';
import type { TMasterFilters, TServiceFilters } from '../model/schema';

const activeService = {
  isActive: true,
  components: { none: { service: { isActive: false } } },
};

export async function getServices({ category, master, id }: TServiceFilters & { id?: string } = {}) {
  const availablePrice = {
    category: { masters: { some: { isActive: true, id: master } } },
  };

  const services = await prisma.service.findMany({
    where: { ...activeService, id, categoryId: category, prices: { some: availablePrice } },
    orderBy: [{ position: 'asc' }, { id: 'asc' }],
    select: {
      id: true,
      name: true,
      durationMinutes: true,
      category: { select: { id: true, name: true, position: true } },
      prices: {
        where: availablePrice,
        orderBy: [{ price: 'asc' }, { categoryId: 'asc' }],
        select: {
          price: true,
          category: { select: { id: true, name: true } },
        },
      },
      components: {
        orderBy: { position: 'asc' },
        select: { service: { select: { id: true, name: true, durationMinutes: true } } },
      },
    },
  });

  return services.map(({ components, ...service }) => ({
    ...service,
    priceFrom: service.prices[0].price,
    components: components.map(item => item.service),
  }));
}

export async function getMasters({ specialty, service, id }: TMasterFilters & { id?: string } = {}) {
  const availablePrice = { service: { ...activeService, id: service } };

  const masters = await prisma.master.findMany({
    where: {
      id,
      isActive: true,
      category: { specialty, prices: { some: availablePrice } },
    },
    orderBy: [{ position: 'asc' }, { id: 'asc' }],
    select: {
      id: true,
      name: true,
      photo: true,
      experienceYears: true,
      bio: true,
      category: {
        select: {
          id: true,
          name: true,
          specialty: true,
          prices: {
            where: availablePrice,
            orderBy: { price: 'asc' },
            take: 1,
            select: { price: true },
          },
        },
      },
      bookings: {
        where: { status: 'completed', review: { isNot: null } },
        orderBy: { review: { createdAt: 'desc' } },
        take: id ? 5 : 1,
        select: {
          client: { select: { name: true } },
          review: { select: { rating: true, text: true, createdAt: true } },
          items: { orderBy: { position: 'asc' }, select: { name: true } },
        },
      },
    },
  });

  return masters.map(({ category: { prices, ...category }, bookings, ...master }) => ({
    ...master,
    category,
    priceFrom: prices[0].price,
    reviews: bookings.map(({ client, review, items }) => ({
      author: client.name.trim().split(/\s+/)[0],
      text: review?.text,
      rating: review?.rating,
      createdAt: review?.createdAt.toISOString(),
      services: items.map(item => item.name),
    })),
  }));
}

export async function getMaster(id: string) {
  const [master] = await getMasters({ id });
  if (!master) {
    return null;
  }

  return { ...master, services: await getServices({ master: id }) };
}
