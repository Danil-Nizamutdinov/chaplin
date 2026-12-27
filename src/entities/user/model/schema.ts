import * as v from 'valibot';
import { Role } from '@/generated/prisma/enums';

export const roleSchema = v.enum(Role);

export const userSchema = v.object({
  id: v.string(),
  name: v.string(),
  email: v.string(),
  phone: v.nullish(v.string()),
  role: roleSchema,
  masterId: v.optional(v.string()),
});

export type TUser = v.InferOutput<typeof userSchema>;
