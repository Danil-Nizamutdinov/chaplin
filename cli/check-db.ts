import 'dotenv/config';
import { prisma } from '@/shared/lib/prisma';

try {
  const [database] = await prisma.$queryRaw<{ name: string }[]>`SELECT current_database() AS name`;
  console.log(`Подключение к PostgreSQL установлено. База данных — ${database.name}.`);
}
finally {
  await prisma.$disconnect();
}
