import type { getMaster, getMasters, getServices } from '../api/api';

export type TService = Awaited<ReturnType<typeof getServices>>[number];
export type TMaster = Awaited<ReturnType<typeof getMasters>>[number];
export type TMasterDetails = NonNullable<Awaited<ReturnType<typeof getMaster>>>;
