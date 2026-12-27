import type { EnumObj } from '@/shared/types';

export const AUTH_MODE = {
  login: 'login',
  register: 'register',
  team: 'team',
} as const;

export type TAuthMode = EnumObj<typeof AUTH_MODE>;

export const FORM_SPACING: Record<TAuthMode, string> = {
  [AUTH_MODE.login]: 'gap-26',
  [AUTH_MODE.register]: 'gap-20',
  [AUTH_MODE.team]: 'gap-20',
};
