import * as v from 'valibot';
import { roleSchema } from '@/entities/user';

const credentials = {
  email: v.pipe(v.string(), v.trim(), v.toLowerCase(), v.maxLength(254, 'email'), v.email('email')),
  password: v.pipe(v.string(), v.minLength(8, 'password'), v.maxLength(128, 'password')),
};

export const loginSchema = v.strictObject({
  ...credentials,
  role: roleSchema,
});

export const registrationSchema = v.strictObject({
  name: v.pipe(v.string(), v.trim(), v.minLength(1, 'name'), v.maxLength(100, 'name')),
  phone: v.pipe(
    v.string(),
    v.trim(),
    v.maxLength(32, 'phone'),
    v.transform(value => value.replace(/[\s()-]/g, '')),
    v.regex(/^(?:\+7|8)\d{10}$/, 'phone'),
    v.transform(value => `+7${value.slice(-10)}`),
  ),
  ...credentials,
  consent: v.literal(true, 'consent'),
});

export type TLogin = v.InferOutput<typeof loginSchema>;
export type TRegistration = v.InferOutput<typeof registrationSchema>;
