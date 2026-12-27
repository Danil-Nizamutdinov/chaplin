import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { TAvailability, TSelection } from '@/entities/booking';

export type TBookingDraft = TSelection & {
  clientId: string;
  source: { master?: string; service?: string };
  startsAt?: string;
};

export type TConfirmation = TBookingDraft & Pick<TAvailability, 'details' | 'bonusPoints'> & {
  startsAt: string;
};

type TBookingStore = {
  draft: TBookingDraft | null;
  confirmation: TConfirmation | null;
  choose: (draft: TBookingDraft) => void;
  confirm: (confirmation: TConfirmation) => void;
  clear: () => void;
};

export const useBookingStore = create<TBookingStore>()(persist(
  set => ({
    draft: null,
    confirmation: null,
    choose: draft => set({ draft, confirmation: null }),
    confirm: confirmation => set({ confirmation }),
    clear: () => set({ draft: null, confirmation: null }),
  }),
  {
    name: 'chaplin-booking',
    storage: createJSONStorage(() => sessionStorage),
  },
));
