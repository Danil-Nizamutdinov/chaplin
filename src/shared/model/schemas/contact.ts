import * as v from 'valibot';

export const contactSchema = v.object({
  name: v.pipe(v.string(), v.trim(), v.minLength(1, 'name'), v.maxLength(100, 'name')),
  phone: v.pipe(
    v.string(),
    v.trim(),
    v.maxLength(32, 'phone'),
    v.transform(value => value.replace(/[\s()-]/g, '')),
    v.regex(/^(?:\+7|8)\d{10}$/, 'phone'),
    v.transform(value => `+7${value.slice(-10)}`),
  ),
  email: v.pipe(v.string(), v.trim(), v.toLowerCase(), v.maxLength(254, 'email'), v.email('email')),
  consent: v.literal(true, 'consent'),
});
