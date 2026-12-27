import 'dotenv/config';
import { hashPassword } from 'better-auth/crypto';
import type { Prisma } from '@/generated/prisma/client';
import { Role } from '@/generated/prisma/enums';
import { addDays, dayStart, getDay } from '@/shared/lib/date';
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
] as const;

const services = [
  { id: 'mens-haircut', name: 'Мужская стрижка', categoryId: 'haircuts', durationMinutes: 45 },
  { id: 'womens-haircut', name: 'Женская стрижка', categoryId: 'haircuts', durationMinutes: 60 },
  { id: 'beard-trim', name: 'Оформление бороды', categoryId: 'beard', durationMinutes: 30 },
  { id: 'haircut-and-beard', name: 'Стрижка и борода', categoryId: 'packages', durationMinutes: 75 },
  { id: 'styling', name: 'Укладка', categoryId: 'styling', durationMinutes: 30 },
  { id: 'clipper-cut', name: 'Стрижка машинкой', categoryId: 'haircuts', durationMinutes: 30 },
] as const;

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

const clients = {
  guest: 'Гость',
  ilya: 'Илья Соколов',
  maria: 'Мария Кузнецова',
  artem: 'Артём Никитин',
  darya: 'Дарья Беляева',
  boris: 'Борис Павлов',
  alina: 'Алина Крылова',
  denis: 'Денис Ковалёв',
  olga: 'Ольга Лазарева',
  pavel: 'Павел Морозов',
  sofia: 'Софья Лебедева',
  oleg: 'Олег Васильев',
  elena: 'Елена Попова',
  maxim: 'Максим Зайцев',
  vera: 'Вера Петрова',
  roman: 'Роман Семёнов',
  anna: 'Анна Волкова',
  kirill: 'Кирилл Титов',
  katya: 'Екатерина Мельникова',
  vadim: 'Вадим Карпов',
  liza: 'Елизавета Котова',
  alex: 'Алексей Егоров',
  irina: 'Ирина Белова',
  timur: 'Тимур Орлов',
  svetlana: 'Светлана Громова',
};

type TVisit = [
  day: number,
  time: string,
  client: keyof typeof clients,
  masterId: typeof masters[number]['id'],
  services: (typeof services[number]['id'])[],
  review?: string,
  rating?: number,
];

const visits: TVisit[] = [
  [-285, '11:30', 'ilya', 'anton-mironov', ['mens-haircut', 'beard-trim'], 'Антон сохранил длину и показал, как укладывать волосы дома.'],
  [-249, '15:00', 'maria', 'anna-belova', ['styling'], 'Очень понравилась укладка. Продержалась до конца вечера.'],
  [-217, '17:00', 'oleg', 'lev-orlov', ['clipper-cut']],
  [-185, '10:30', 'alina', 'nina-volkova', ['womens-haircut', 'styling'], 'Впервые после стрижки кудри лежат хорошо даже без фена.'],
  [-151, '19:00', 'artem', 'anton-mironov', ['haircut-and-beard']],
  [-124, '16:00', 'guest', 'lev-orlov', ['mens-haircut'], 'Лев предложил оставить чёлку чуть длиннее. Теперь она не торчит утром.'],
  [-102, '12:00', 'darya', 'anna-belova', ['womens-haircut'], 'Показала фото каре, Анна подобрала длину под моё лицо.'],
  [-92, '11:00', 'guest', 'anton-mironov', ['mens-haircut', 'beard-trim'], 'Стрижка и борода заняли ровно столько времени, сколько было указано при записи.'],
  [-79, '14:30', 'pavel', 'lev-orlov', ['beard-trim'], 'Попросил оставить длину. Лев аккуратно выровнял контур.'],
  [-68, '18:30', 'olga', 'nina-volkova', ['womens-haircut']],
  [-59, '17:30', 'guest', 'lev-orlov', ['clipper-cut', 'beard-trim']],
  [-49, '19:00', 'boris', 'anton-mironov', ['mens-haircut']],
  [-39, '12:00', 'elena', 'anna-belova', ['styling'], 'Укладка получилась лёгкой, без ощущения лака на волосах.'],
  [-31, '14:00', 'guest', 'anton-mironov', ['haircut-and-beard'], 'Второй раз у Антона. Сразу вспомнил, какой длины я оставляю бороду.'],
  [-26, '11:00', 'maxim', 'lev-orlov', ['mens-haircut', 'beard-trim'], 'Успел на стрижку и бороду в обеденный перерыв.'],
  [-24, '16:30', 'sofia', 'nina-volkova', ['styling'], 'Волны красивые, но к вечеру немного распустились.', 4],
  [-21, '12:00', 'denis', 'anton-mironov', ['clipper-cut']],
  [-19, '18:00', 'anna', 'anna-belova', ['womens-haircut', 'styling']],
  [-16, '10:30', 'roman', 'lev-orlov', ['mens-haircut']],
  [-14, '17:00', 'vera', 'nina-volkova', ['womens-haircut'], 'Нина убрала сухие кончики и сохранила длину.'],
  [-12, '19:30', 'kirill', 'anton-mironov', ['mens-haircut', 'beard-trim'], 'Стрижка хорошо отрастает, вернусь через месяц.'],
  [-10, '12:00', 'katya', 'anna-belova', ['womens-haircut']],
  [-9, '20:00', 'timur', 'lev-orlov', ['beard-trim']],
  [-8, '15:30', 'irina', 'nina-volkova', ['styling']],
  [-7, '11:00', 'vadim', 'anton-mironov', ['haircut-and-beard']],
  [-6, '12:30', 'liza', 'anna-belova', ['styling']],
  [-6, '18:00', 'alex', 'lev-orlov', ['clipper-cut'], 'Быстро и ровно, особенно понравился переход на висках.'],
  [-5, '15:00', 'svetlana', 'nina-volkova', ['womens-haircut', 'styling']],
  [-4, '10:30', 'guest', 'anton-mironov', ['mens-haircut']],
  [-4, '14:00', 'maria', 'anna-belova', ['womens-haircut'], 'Даже утром достаточно просто расчесать волосы.'],
  [-4, '18:30', 'oleg', 'lev-orlov', ['mens-haircut', 'beard-trim']],
  [-3, '11:00', 'alina', 'nina-volkova', ['womens-haircut']],
  [-3, '16:30', 'ilya', 'anton-mironov', ['beard-trim'], 'Контур получился ровно таким, как я просил.'],
  [-2, '10:00', 'darya', 'anna-belova', ['womens-haircut', 'styling']],
  [-2, '12:00', 'artem', 'lev-orlov', ['mens-haircut'], 'Пришлось немного подождать, но результатом доволен.', 4],
  [-2, '17:00', 'pavel', 'anton-mironov', ['haircut-and-beard']],
  [-2, '19:30', 'olga', 'nina-volkova', ['styling'], 'Собралась на мероприятие за полчаса. Локоны пережили даже дождь.'],
  [-1, '10:30', 'boris', 'anton-mironov', ['mens-haircut', 'beard-trim']],
  [-1, '12:00', 'elena', 'anna-belova', ['womens-haircut']],
  [-1, '14:00', 'maxim', 'lev-orlov', ['clipper-cut']],
  [-1, '16:00', 'sofia', 'nina-volkova', ['womens-haircut']],
  [-1, '19:00', 'denis', 'anton-mironov', ['mens-haircut'], 'Показал Антону старую фотографию. Стрижку повторил в точности.'],
  [0, '10:00', 'roman', 'lev-orlov', ['beard-trim']],
  [0, '10:30', 'anna', 'anna-belova', ['styling']],
  [0, '11:30', 'kirill', 'anton-mironov', ['haircut-and-beard']],
  [0, '12:00', 'vera', 'nina-volkova', ['womens-haircut']],
  [0, '17:00', 'timur', 'lev-orlov', ['mens-haircut']],
  [0, '18:00', 'katya', 'anna-belova', ['styling']],
  [0, '19:00', 'vadim', 'anton-mironov', ['beard-trim']],
  [0, '19:30', 'irina', 'nina-volkova', ['womens-haircut', 'styling']],
  [1, '11:30', 'alex', 'lev-orlov', ['mens-haircut']],
  [1, '14:00', 'liza', 'anna-belova', ['womens-haircut']],
  [1, '16:00', 'ilya', 'anton-mironov', ['mens-haircut']],
  [1, '18:30', 'svetlana', 'nina-volkova', ['styling']],
  [3, '17:30', 'guest', 'lev-orlov', ['beard-trim']],
];

const now = new Date();
const today = getDay(now);
const demo = process.env.NODE_ENV !== 'production';

function getShifts() {
  const days = new Set(Array.from({ length: 7 }, (_, index) => index));
  if (demo) visits.forEach(([day]) => days.add(day));

  return masters.flatMap(({ id: masterId }) => Array.from(days).flatMap((day) => {
    const date = addDays(today, day);
    return [
      { masterId, startsAt: new Date(`${date}T10:00:00+03:00`), endsAt: new Date(`${date}T13:15:00+03:00`) },
      { masterId, startsAt: new Date(`${date}T14:00:00+03:00`), endsAt: new Date(`${date}T22:00:00+03:00`) },
    ];
  }));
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

async function seedVisits(db: Prisma.TransactionClient) {
  const customers = Object.entries(clients).map(([key, name], index) => ({
    id: `demo-${key}`,
    name,
    phone: `+7900000${String(index).padStart(4, '0')}`,
    email: `${key}@chaplin.test`,
    createdAt: dayStart(addDays(today, -300)),
  }));
  await db.user.createMany({ data: customers, skipDuplicates: true });

  const guestId = 'demo-guest';
  await db.account.upsert({
    where: { id: `${guestId}-credential` },
    update: {},
    create: {
      id: `${guestId}-credential`,
      userId: guestId,
      accountId: guestId,
      providerId: 'credential',
      password: await hashPassword('guest1234'),
    },
  });

  for (const [day, time, client, masterId, serviceIds, review, rating = 5] of visits) {
    const id = `demo-visit-${client}-${day}`;
    const customer = customers.find(item => item.id === `demo-${client}`)!;
    const master = masters.find(item => item.id === masterId)!;
    const items = serviceIds.map((serviceId, position) => {
      const service = services.find(item => item.id === serviceId)!;
      const rate = prices.find(item => item.serviceId === serviceId && item.categoryId === master.categoryId);
      if (!rate) throw new Error(`Не найден тариф для ${serviceId} у ${masterId}`);
      return { serviceId, position, name: service.name, durationMinutes: service.durationMinutes, price: rate.price };
    });
    const totalPrice = items.reduce((sum, item) => sum + item.price, 0);
    const minutes = items.reduce((sum, item) => sum + item.durationMinutes, 0);
    const startsAt = new Date(`${addDays(today, day)}T${time}:00+03:00`);
    const endsAt = new Date(startsAt.getTime() + minutes * 60_000);
    const completed = endsAt <= now;

    await db.booking.upsert({
      where: { id },
      update: {},
      create: {
        id,
        clientId: customer.id,
        contactName: customer.name,
        phone: customer.phone,
        email: customer.email,
        masterId,
        startsAt,
        endsAt,
        createdAt: new Date(startsAt.getTime() - 4 * 86_400_000),
        totalPrice,
        bonusPoints: completed ? Math.floor(totalPrice * 0.05) : null,
        status: completed ? 'completed' : 'confirmed',
        items: { create: items },
        review: completed && review ? { create: { text: review, rating, createdAt: endsAt } } : undefined,
      },
    });
  }

  const balances = await db.booking.groupBy({
    by: ['clientId'],
    where: { clientId: { in: customers.map(customer => customer.id) }, status: 'completed' },
    _sum: { bonusPoints: true },
  });

  for (const { clientId, _sum } of balances) {
    const balance = _sum.bonusPoints ?? 0;
    await db.bonusAccount.upsert({
      where: { userId: clientId },
      update: { balance },
      create: { userId: clientId, balance },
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
    if (demo) {
      await seedStaff(db);
      await seedVisits(db);
    }
  });
  console.log('Демонстрационные данные Чаплина загружены.');
}
finally {
  await prisma.$disconnect();
}
