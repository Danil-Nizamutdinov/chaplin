import * as v from 'valibot';
import { contactSchema } from '@/shared/model/schemas/contact';

export const bookingContactsSchema = v.strictObject({
  ...contactSchema.entries,
  comment: v.optional(v.pipe(v.string(), v.trim(), v.maxLength(500)), ''),
});
