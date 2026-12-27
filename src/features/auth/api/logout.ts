'use server';

import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { ROUTE_PATH } from '@/app-layer/config/routes';
import { auth } from '@/shared/lib/auth';

export async function logout() {
  await auth.api.signOut({ headers: await headers() });
  redirect(ROUTE_PATH.home);
}
