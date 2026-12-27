import 'server-only';
import { betterAuth } from 'better-auth';
import { prismaAdapter } from 'better-auth/adapters/prisma';
import { APIError } from 'better-auth/api';
import { nextCookies } from 'better-auth/next-js';
import { Role } from '@/generated/prisma/enums';
import { prisma } from '@/shared/lib/prisma';

export const auth = betterAuth({
  baseURL: process.env.BETTER_AUTH_URL,
  database: prismaAdapter(prisma, { provider: 'postgresql', transaction: true }),
  emailAndPassword: { enabled: true },
  user: {
    additionalFields: {
      phone: { type: 'string', required: false },
      role: {
        type: [Role.client, Role.master, Role.admin],
        defaultValue: Role.client,
        input: false,
      },
    },
  },
  databaseHooks: {
    session: {
      create: {
        before: async (session, ctx) => {
          if (ctx?.path !== '/sign-in/email') return;

          const user = await prisma.user.findUnique({
            where: { id: session.userId },
            select: { role: true, master: { select: { isActive: true } } },
          });

          if (!user || user.role !== ctx.headers?.get('x-login-role')
            || (user.role === Role.master && !user.master?.isActive)) {
            throw new APIError('UNAUTHORIZED', { message: 'Invalid email or password' });
          }
        },
      },
    },
  },
  plugins: [nextCookies()],
});
