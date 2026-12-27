import * as v from 'valibot';
import { Specialty } from '@/generated/prisma/enums';

export const catalogIdSchema = v.pipe(
  v.string(),
  v.maxLength(80),
  v.regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
);

export const serviceFiltersSchema = v.strictObject({
  category: v.optional(catalogIdSchema),
  master: v.optional(catalogIdSchema),
});

export const masterFiltersSchema = v.strictObject({
  specialty: v.optional(v.enum(Specialty)),
  service: v.optional(catalogIdSchema),
});

export type TServiceFilters = v.InferOutput<typeof serviceFiltersSchema>;
export type TMasterFilters = v.InferOutput<typeof masterFiltersSchema>;
