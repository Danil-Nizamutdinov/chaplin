import 'server-only';
import * as v from 'valibot';
import { getBookingPath, getMasterPath, ROUTE_PATH } from '@/app-layer/config/routes';
import { catalogIdSchema } from '@/entities/catalog';

export type TQuery = Record<string, string | string[] | undefined>;

export const getBookingSelection = ({ service, master }: TQuery) => ({
  service: v.is(catalogIdSchema, service) ? service : undefined,
  master: v.is(catalogIdSchema, master) ? master : undefined,
});

export const getBookingReturn = ({ redirect }: TQuery) => {
  if (typeof redirect !== 'string') return;

  const [path, query] = redirect.split('?');
  if (path !== ROUTE_PATH.booking) return;

  const selection = getBookingSelection(Object.fromEntries(new URLSearchParams(query)));
  return {
    returnTo: getBookingPath(selection),
    backHref: selection.master ? getMasterPath(selection.master) : ROUTE_PATH.services,
  };
};
