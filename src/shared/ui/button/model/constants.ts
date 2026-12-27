import type { EnumObj } from '@/shared/types';

export const BUTTON_VARIANT = {
  primary: 'primary',
  outline: 'outline',
  error: 'error',
} as const;

export const BUTTON_SIZE = {
  regular: 'regular',
  compact: 'compact',
} as const;

export type TButtonVariant = EnumObj<typeof BUTTON_VARIANT>;
export type TButtonSize = EnumObj<typeof BUTTON_SIZE>;

export const BUTTON_VARIANT_MAP: Record<TButtonVariant, string> = {
  [BUTTON_VARIANT.primary]: 'border-transparent bg-white-200 text-black-300',
  [BUTTON_VARIANT.outline]: 'border-grey-300 text-white-200',
  [BUTTON_VARIANT.error]: 'border-red-100 text-red-100',
};

export const BUTTON_SIZE_MAP: Record<TButtonSize, string> = {
  [BUTTON_SIZE.regular]: 't9 min-h-54 px-24 py-10',
  [BUTTON_SIZE.compact]: 't18 min-h-44 px-9 py-8 t:px-16',
};
