import 'dotenv/config';
import { hashPassword } from 'better-auth/crypto';
import type { Prisma } from '@/generated/prisma/client';
import { Role } from '@/generated/prisma/enums';
import { prisma } from '@/shared/lib/prisma';

const masters = [
  {
    id: 'anton-mironov',
    name: 'Антон Миронов',
    categoryId: 'top-barber',
    photo: '/images/master-anton.png',
    experienceYears: 8,
    bio: 'Мужские стрижки и уход за бородой. Люблю классические формы и плавные переходы от коротких волос к длинным.',
  },
  {
    id: 'anna-belova',
    name: 'Анна Белова',
    categoryId: 'stylist',
    photo: '/images/master-anna.png',
    experienceYears: 5,
    bio: 'Стригу каре и боб. Покажу, как уложить волосы дома с помощью фена и круглой щётки.',
  },
  {
    id: 'lev-orlov',
    name: 'Лев Орлов',
    categoryId: 'barber',
    photo: '/images/master-lev.png',
    experienceYears: 3,
    bio: 'Делаю короткие стрижки и фейды. Подбираю форму бороды с учётом направления роста волос.',
  },
  {
    id: 'nina-volkova',
    name: 'Нина Волкова',
    categoryId: 'top-stylist',
    photo: '/images/master-nina.png',
    experienceYears: 9,
    bio: 'Работаю с длинными и вьющимися волосами. Люблю многослойные стрижки и мягкие волны.',
  },
];

const services = [
  { id: 'mens-haircut', name: 'Мужская стрижка', categoryId: 'haircuts', durationMinutes: 45 },
  { id: 'womens-haircut', name: 'Женская стрижка', categoryId: 'haircuts', durationMinutes: 60 },
  { id: 'beard-trim', name: 'Оформление бороды', categoryId: 'beard', durationMinutes: 30 },
  { id: 'haircut-and-beard', name: 'Стрижка и борода', categoryId: 'packages', durationMinutes: 75 },
  { id: 'styling', name: 'Укладка', categoryId: 'styling', durationMinutes: 30 },
  { id: 'clipper-cut', name: 'Стрижка машинкой', categoryId: 'haircuts', durationMinutes: 30 },
];

const prices = [
  { serviceId: 'mens-haircut', categoryId: 'barber', price: 1100 },
  { serviceId: 'mens-haircut', categoryId: 'top-barber', price: 1500 },
  { serviceId: 'womens-haircut', categoryId: 'stylist', price: 2200 },
  { serviceId: 'womens-haircut', categoryId: 'top-stylist', price: 2600 },
  { serviceId: 'beard-trim', categoryId: 'barber', price: 500 },
  { serviceId: 'beard-trim', categoryId: 'top-barber', price: 900 },
  { serviceId: 'haircut-and-beard', categoryId: 'top-barber', price: 2400 },
  { serviceId: 'styling', categoryId: 'stylist', price: 1200 },
  { serviceId: 'styling', categoryId: 'top-stylist', price: 1600 },
  { serviceId: 'clipper-cut', categoryId: 'barber', price: 600 },
  { serviceId: 'clipper-cut', categoryId: 'top-barber', price: 1000 },
];

const visits = [
  {
    id: 'demo-ilya-visit',
    clientId: 'demo-ilya',
    masterId: 'anton-mironov',
    startsAt: new Date('2026-06-05T11:30:00+03:00'),
    services: ['mens-haircut', 'beard-trim'],
    review: 'Антон сохранил длину и показал, как укладывать волосы дома.',
  },
  {
    id: 'demo-maria-visit',
    clientId: 'demo-maria',
    masterId: 'anna-belova',
    startsAt: new Date('2026-06-05T15:00:00+03:00'),
    services: ['styling'],
    review: 'Очень понравилась укладка. Продержалась до конца вечера.',
  },
];

function getShifts() {
  const format = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Moscow' });
  const now = Date.now();
  const week = Array.from({ length: 7 }, (_, index) => format.format(now + index * 86_400_000));
  const dates = ['2026-06-05', ...week];

  return masters.flatMap(({ id: masterId }) => dates.flatMap(date => [
    { masterId, startsAt: new Date(`${date}T10:00:00+03:00`), endsAt: new Date(`${date}T13:15:00+03:00`) },
    { masterId, startsAt: new Date(`${date}T14:00:00+03:00`), endsAt: new Date(`${date}T22:00:00+03:00`) },
  ]));
}

async function seedStaff(db: Prisma.TransactionClient) {
  const availableMasters = await db.master.findMany({
    where: { id: { in: masters.map(master => master.id) }, userId: null },
    select: { id: true, name: true },
  });
  const staff = [
    { id: 'admin', name: 'Администратор', role: Role.admin, password: 'root1234' },
    ...availableMasters.map(master => ({ ...master, role: Role.master, password: 'master123' })),
  ];

  for (const { id, name, role, password } of staff) {
    const userId = `demo-${id}`;
    await db.user.upsert({
      where: { id: userId },
      update: {},
      create: {
        id: userId,
        name,
        email: `${id}@chaplin.test`,
        role,
        master: role === Role.master ? { connect: { id, user: null } } : undefined,
        accounts: {
          create: {
            id: `${userId}-credential`,
            providerId: 'credential',
            accountId: userId,
            password: await hashPassword(password),
          },
        },
      },
    });
  }
}

try {
  await prisma.$transaction(async (db) => {
    await db.masterCategory.createMany({
      skipDuplicates: true,
      data: [
        { id: 'top-barber', name: 'Топ-барбер', specialty: 'barber' },
        { id: 'barber', name: 'Барбер', specialty: 'barber' },
        { id: 'stylist', name: 'Стилист', specialty: 'stylist' },
        { id: 'top-stylist', name: 'Топ-стилист', specialty: 'stylist' },
      ],
    });
    await db.master.createMany({
      skipDuplicates: true,
      data: masters.map((master, position) => ({ ...master, position })),
    });
    if (process.env.NODE_ENV !== 'production') {
      await seedStaff(db);
    }
    await db.serviceCategory.createMany({
      skipDuplicates: true,
      data: [
        { id: 'haircuts', name: 'Стрижки', position: 0 },
        { id: 'beard', name: 'Борода', position: 1 },
        { id: 'packages', name: 'Комплексы', position: 2 },
        { id: 'styling', name: 'Укладки', position: 3 },
      ],
    });
    await db.service.createMany({
      skipDuplicates: true,
      data: services.map((service, position) => ({ ...service, position })),
    });
    await db.servicePrice.createMany({ data: prices, skipDuplicates: true });
    await db.packageItem.createMany({
      skipDuplicates: true,
      data: [
        { packageId: 'haircut-and-beard', serviceId: 'mens-haircut', position: 0 },
        { packageId: 'haircut-and-beard', serviceId: 'beard-trim', position: 1 },
      ],
    });
    await db.workShift.createMany({ data: getShifts(), skipDuplicates: true });
    await db.user.createMany({
      skipDuplicates: true,
      data: [
        { id: 'demo-ilya', name: 'Илья', email: 'ilya@example.invalid' },
        { id: 'demo-maria', name: 'Мария', email: 'maria@example.invalid' },
      ],
    });

    for (const visit of visits) {
      const master = masters.find(item => item.id === visit.masterId);
      const items = visit.services.map((serviceId, position) => {
        const service = services.find(item => item.id === serviceId);
        const rate = prices.find(item => item.serviceId === serviceId && item.categoryId === master?.categoryId);
        if (!service || !rate) {
          throw new Error(`Не найден тариф для ${serviceId} у ${visit.masterId}`);
        }
        return { serviceId, position, name: service.name, durationMinutes: service.durationMinutes, price: rate.price };
      });
      const totalPrice = items.reduce((sum, item) => sum + item.price, 0);
      const minutes = items.reduce((sum, item) => sum + item.durationMinutes, 0);
      const endsAt = new Date(visit.startsAt.getTime() + minutes * 60_000);
      const bonusPoints = Math.floor(totalPrice * 0.05);

      await db.booking.upsert({
        where: { id: visit.id },
        update: {},
        create: {
          id: visit.id,
          clientId: visit.clientId,
          masterId: visit.masterId,
          startsAt: visit.startsAt,
          createdAt: visit.startsAt,
          endsAt,
          totalPrice,
          bonusPoints,
          status: 'completed',
          items: { create: items },
          review: { create: { text: visit.review, rating: 5, createdAt: endsAt } },
        },
      });
      await db.bonusAccount.upsert({
        where: { userId: visit.clientId },
        update: {},
        create: { userId: visit.clientId, balance: bonusPoints },
      });
    }
  });
  console.log('Демонстрационные данные Чаплина загружены.');
}
finally {
  await prisma.$disconnect();
}
