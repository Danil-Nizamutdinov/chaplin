import * as v from 'valibot';

export const reviewSchema = v.strictObject({
  bookingId: v.pipe(v.string(), v.trim(), v.minLength(1), v.maxLength(80)),
  rating: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(5)),
  text: v.pipe(v.string(), v.trim(), v.minLength(1), v.maxLength(1000)),
});

export type TReview = v.InferOutput<typeof reviewSchema>;
