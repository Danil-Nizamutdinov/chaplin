import * as v from 'valibot';

export const tabSchema = v.object({
  value: v.string(),
  label: v.string(),
  disabled: v.optional(v.boolean()),
  error: v.optional(v.boolean()),
  panelId: v.optional(v.string()),
});

export type TTab = v.InferOutput<typeof tabSchema>;
