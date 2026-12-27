import * as v from 'valibot';

export const commonDataSchema = v.partial(v.object({
  header: v.object({
    title: v.string(),
  }),
  footer: v.object({
    title: v.string(),
  }),
}));

export type TCommonSchema = v.InferOutput<typeof commonDataSchema>;
