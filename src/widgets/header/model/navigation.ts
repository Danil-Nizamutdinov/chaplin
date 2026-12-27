import { ROUTE_PATH } from '@/app-layer/config/routes';
import type { TUser } from '@/entities/user';

export type THeaderAccount = Pick<TUser, 'role'> & {
  logoutAction: () => Promise<void>;
};

export const NAVIGATION = [
  { title: 'services', href: ROUTE_PATH.services },
  { title: 'masters', href: ROUTE_PATH.masters },
  { title: 'about', href: ROUTE_PATH.about },
] as const;
