import 'dotenv/config';
import { randomBytes, randomUUID } from 'node:crypto';
import { hashPassword } from 'better-auth/crypto';
import * as v from 'valibot';
import { catalogIdSchema } from '@/entities/catalog';
import { Role } from '@/generated/prisma/enums';
import { prisma } from '@/shared/lib/prisma';

const emailSchema = v.pipe(v.string(), v.trim(), v.toLowerCase(), v.maxLength(254), v.email());
const staffSchema = v.union([
  v.strictTuple([v.literal(Role.admin), emailSchema]),
  v.strictTuple([v.literal(Role.master), emailSchema, catalogIdSchema]),
]);

async function createStaff() {
  const result = v.safeParse(staffSchema, process.argv.slice(2));
  if (!result.success) {
    throw new Error('Используйте staff:create -- admin <email> или staff:create -- master <email> <masterId>');
  }

  const [role, email, masterId] = result.output;
  const password = randomBytes(18).toString('base64url');
  const hash = await hashPassword(password);
  const id = randomUUID();

  await prisma.$transaction(async (db) => {
    const master = masterId
      ? await db.master.findFirst({ where: { id: masterId, isActive: true, userId: null } })
      : null;
    if (role === Role.master && !master) throw new Error('Карточка недоступна или уже связана с сотрудником.');

    await db.user.create({
      data: {
        id,
        name: master?.name ?? 'Администратор',
        email,
        role,
        accounts: {
          create: { id: randomUUID(), providerId: 'credential', accountId: id, password: hash },
        },
      },
    });

    if (master) {
      const { count } = await db.master.updateMany({
        where: { id: master.id, userId: null, isActive: true },
        data: { userId: id },
      });
      if (!count) throw new Error('Не удалось привязать карточку мастера.');
    }
  });

  console.log(`Создан сотрудник ${email}. Пароль для входа: ${password}`);
}

try {
  await createStaff();
}
catch (error) {
  console.error(error instanceof Error && !('code' in error) ? error.message : 'Не удалось создать сотрудника. Проверьте почту и подключение к базе.');
  process.exitCode = 1;
}
finally {
  await prisma.$disconnect();
}
