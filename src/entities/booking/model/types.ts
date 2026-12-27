import type { getAvailability, getBookingCatalog, getMasterSchedule } from '../api/api';

export type TBookingMaster = Awaited<ReturnType<typeof getBookingCatalog>>[number];
export type TAvailability = NonNullable<Awaited<ReturnType<typeof getAvailability>>>;
export type TBookingDetails = TAvailability['details'];
export type TMasterSchedule = Awaited<ReturnType<typeof getMasterSchedule>>;
