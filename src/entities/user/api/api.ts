import 'server-only';
import { headers } from 'next/headers';
import { cache } from 'react';
import * as v from 'valibot';
import { Role } from '@/generated/prisma/enums';
import { auth } from '@/shared/lib/auth';
import { prisma } from '@/shared/lib/prisma';
import { userSchema } from '../model/schema';

export const getCurrentUser = cache(async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
    query: { disableRefresh: true },
  });
  if (!session) return null;

  const { id, role } = session.user;
  const master = role === Role.master
    ? await prisma.master.findUnique({ where: { userId: id, isActive: true }, select: { id: true } })
    : null;
  if (role === Role.master && !master) return null;

  return v.parse(userSchema, { ...session.user, masterId: master?.id });
});
