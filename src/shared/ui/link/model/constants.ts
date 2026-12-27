import type { EnumObj } from '@/shared/types';

export const LINK_SIZE = {
  auto: 'auto',
  regular: 'regular',
  large: 'large',
} as const;

export type TLinkSize = EnumObj<typeof LINK_SIZE>;

export const LINK_SIZE_MAP: Record<TLinkSize, string> = {
  [LINK_SIZE.auto]: '',
  [LINK_SIZE.regular]: 'min-h-44',
  [LINK_SIZE.large]: 'h6 min-h-83 py-12 d:min-h-103',
};
