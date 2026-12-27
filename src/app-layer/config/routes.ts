import { PERIOD, type TPeriod } from '@/entities/statistics';
import { Role } from '@/entities/user';

export const ROUTE_PATH = {
  home: '/',
  studio: '/#studio',
  services: '/services/',
  masters: '/masters/',
  about: '/about/',

  login: '/login/',
  register: '/register/',
  registerSuccess: '/register/success/',
  teamLogin: '/team/login/',
  signIn: '/api/auth/sign-in/email/',
  signUp: '/api/auth/sign-up/email/',

  booking: '/booking/',
  bookingConfirm: '/booking/confirm/',
  bookingSuccess: '/booking/success/',
  bookingSlots: '/api/booking/slots/',
  createBooking: '/api/booking/',

  account: '/account/',
  accountHistory: '/account/history/',
  review: '/account/review/',
  reviewSuccess: '/account/review/success/',
  createReview: '/api/reviews/',

  masterSchedule: '/master/schedule/',
  completeVisit: '/api/booking/complete/',
  adminStatistics: '/admin/statistics/',
  adminReport: '/admin/report/',
} as const;

export const getMasterPath = (id: string) => `${ROUTE_PATH.masters}${encodeURIComponent(id)}/`;

export const ROLE_HOME = {
  [Role.client]: ROUTE_PATH.account,
  [Role.master]: ROUTE_PATH.masterSchedule,
  [Role.admin]: ROUTE_PATH.adminStatistics,
} as const satisfies Record<Role, string>;

export const getAdminPath = (
  path: typeof ROUTE_PATH.adminStatistics | typeof ROUTE_PATH.adminReport,
  period: TPeriod,
) => period === PERIOD.week ? path : `${path}?${new URLSearchParams({ period })}`;

export const withRedirect = (path: string, redirect?: string) =>
  redirect ? `${path}?${new URLSearchParams({ redirect })}` : path;

export const getBookingPath = ({ service, master }: { service?: string; master?: string } = {}) => {
  const query = new URLSearchParams();
  if (service) query.set('service', service);
  if (master) query.set('master', master);
  return query.size ? `${ROUTE_PATH.booking}?${query}` : ROUTE_PATH.booking;
};

export const getBookingSuccessPath = (id: string) =>
  `${ROUTE_PATH.bookingSuccess}?${new URLSearchParams({ id })}`;

export const getReviewPath = (bookingId: string) =>
  `${ROUTE_PATH.review}?${new URLSearchParams({ bookingId })}`;

export const getReviewSuccessPath = (bookingId: string) =>
  `${ROUTE_PATH.reviewSuccess}?${new URLSearchParams({ bookingId })}`;

export const getPhoneHref = (phone: string) => `tel:${phone.replace(/[^+\d]/g, '')}`;
