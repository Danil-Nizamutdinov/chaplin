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

  booking: '/booking/',
  bookingConfirm: '/booking/confirm/',
  bookingSuccess: '/booking/success/',

  account: '/account/',
  accountHistory: '/account/history/',
  review: '/account/review/',
  reviewSuccess: '/account/review/success/',

  masterSchedule: '/master/schedule/',
  adminMasters: '/admin/masters/',
  adminServices: '/admin/services/',
  adminStatistics: '/admin/statistics/',
  adminReport: '/admin/report/',
} as const;

export const getMasterPath = (id: string) => `${ROUTE_PATH.masters}${encodeURIComponent(id)}/`;

export const getLoginPath = (redirect: string) => `${ROUTE_PATH.login}?${new URLSearchParams({ redirect })}`;

export const getBookingLoginPath = (selection: { service?: string; master?: string } = {}) => {
  const query = new URLSearchParams(selection).toString();
  return getLoginPath(query ? `${ROUTE_PATH.booking}?${query}` : ROUTE_PATH.booking);
};

export const getPhoneHref = (phone: string) => `tel:${phone.replace(/[^+\d]/g, '')}`;
