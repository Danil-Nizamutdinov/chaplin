import type { EnumObj } from '@/shared/types';

export const NOTIFICATION_VARIANT = {
  neutral: 'neutral',
  accent: 'accent',
  success: 'success',
  muted: 'muted',
  error: 'error',
} as const;

export type TNotificationVariant = EnumObj<typeof NOTIFICATION_VARIANT>;

export const NOTIFICATION_MAP: Record<TNotificationVariant, string> = {
  [NOTIFICATION_VARIANT.neutral]: 'border-grey-100',
  [NOTIFICATION_VARIANT.accent]: 'border-beige-100',
  [NOTIFICATION_VARIANT.success]: 'border-green-100',
  [NOTIFICATION_VARIANT.muted]: 'border-grey-300',
  [NOTIFICATION_VARIANT.error]: 'border-red-100',
};
