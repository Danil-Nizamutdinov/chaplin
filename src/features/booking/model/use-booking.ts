import { useRouter } from '@/shared/lib/i18n/navigation';
import { ROUTE_PATH } from '@/app-layer/config/routes';
import type { TBookingMaster } from '@/entities/booking';
import { useBookingStore, type TBookingDraft } from './store';
import { useAvailability } from './use-availability';

export const useBooking = (initial: TBookingDraft, masters: TBookingMaster[]) => {
  const { draft, choose, confirm } = useBookingStore();
  const savedMaster = masters.find(master => master.id === draft?.masterId);
  const current = draft?.clientId === initial.clientId
    && draft.date >= initial.date
    && (!initial.source.service || initial.source.service === draft.source.service)
    && savedMaster
    && draft.serviceIds.every(id => savedMaster.services.some(service => service.id === id))
    ? draft
    : initial;
  const { serviceIds, startsAt } = current;
  const router = useRouter();
  const { availability, ...status } = useAvailability(current);
  const time = startsAt && availability?.slots.includes(startsAt) ? startsAt : undefined;

  const toggleService = (id: string) => {
    const next = serviceIds.includes(id) ? serviceIds.filter(value => value !== id) : [...serviceIds, id];
    choose({ ...current, serviceIds: next, startsAt: undefined });
  };

  const proceed = () => {
    if (!availability || !time) return;
    confirm({ ...current, startsAt: time, details: availability.details, bonusPoints: availability.bonusPoints });
    router.push(ROUTE_PATH.bookingConfirm);
  };

  return {
    ...status,
    master: masters.find(master => master.id === current.masterId),
    availability,
    time,
    serviceIds,
    date: current.date,
    toggleService,
    setDate: (date: string) => choose({ ...current, date, startsAt: undefined }),
    setTime: (value: string) => choose({ ...current, startsAt: value }),
    proceed,
  };
};
