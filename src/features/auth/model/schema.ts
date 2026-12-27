import * as v from 'valibot';
import { roleSchema } from '@/entities/user';
import { contactSchema } from '@/shared/model/schemas/contact';

const credentials = {
  email: contactSchema.entries.email,
  password: v.pipe(v.string(), v.minLength(8, 'password'), v.maxLength(128, 'password')),
};

export const loginSchema = v.strictObject({
  ...credentials,
  role: roleSchema,
});

export const registrationSchema = v.strictObject({
  ...contactSchema.entries,
  password: credentials.password,
});

export type TLogin = v.InferOutput<typeof loginSchema>;
export type TRegistration = v.InferOutput<typeof registrationSchema>;
