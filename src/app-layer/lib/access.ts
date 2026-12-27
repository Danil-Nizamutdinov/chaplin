import 'server-only';
import { redirect } from 'next/navigation';
import { Role } from '@/entities/user';
import { getCurrentUser } from '@/entities/user/server';
import { ROLE_HOME, ROUTE_PATH, withRedirect } from '../config/routes';

export async function requireRole(role: Role | readonly Role[], returnTo?: string) {
  const roles = typeof role === 'string' ? [role] : role;
  const user = await getCurrentUser();

  if (!user) {
    redirect(roles.includes(Role.client) ? withRedirect(ROUTE_PATH.login, returnTo) : ROUTE_PATH.teamLogin);
  }
  if (!roles.includes(user.role)) {
    redirect(ROLE_HOME[user.role]);
  }

  return user;
}

export async function requireGuest(returnTo?: string) {
  const user = await getCurrentUser();
  if (user) {
    redirect(user.role === Role.client && returnTo ? returnTo : ROLE_HOME[user.role]);
  }
}

export async function redirectStaff() {
  const user = await getCurrentUser();
  if (user && user.role !== Role.client) redirect(ROLE_HOME[user.role]);
}
