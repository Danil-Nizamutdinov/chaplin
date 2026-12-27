import type { getAvailability, getBookingCatalog } from '../api/api';

export type TBookingMaster = Awaited<ReturnType<typeof getBookingCatalog>>[number];
export type TAvailability = NonNullable<Awaited<ReturnType<typeof getAvailability>>>;
export type TBookingDetails = TAvailability['details'];
