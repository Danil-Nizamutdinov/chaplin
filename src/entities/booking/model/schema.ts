import * as v from 'valibot';
import { catalogIdSchema } from '@/entities/catalog';
import { dayStart, getDay } from '@/shared/lib/date';
import { bookingContactsSchema } from './contacts';

export const selectionSchema = v.strictObject({
  masterId: catalogIdSchema,
  serviceIds: v.pipe(
    v.array(catalogIdSchema),
    v.minLength(1),
    v.maxLength(50),
    v.check(ids => new Set(ids).size === ids.length),
  ),
  date: v.pipe(
    v.string(),
    v.isoDate(),
    v.check((value) => {
      const start = dayStart(value);
      return Number.isFinite(start.getTime()) && value >= getDay() && getDay(start) === value;
    }),
  ),
});

export const bookingSchema = v.strictObject({
  ...selectionSchema.entries,
  ...bookingContactsSchema.entries,
  startsAt: v.pipe(v.string(), v.isoTimestamp()),
  totalPrice: v.pipe(v.number(), v.integer(), v.minValue(1)),
  durationMinutes: v.pipe(v.number(), v.integer(), v.minValue(1)),
});

export const completeVisitSchema = v.strictObject({
  bookingId: v.pipe(v.string(), v.trim(), v.minLength(1), v.maxLength(80)),
});

export type TSelection = v.InferOutput<typeof selectionSchema>;
export type TBookingRequest = v.InferOutput<typeof bookingSchema>;
