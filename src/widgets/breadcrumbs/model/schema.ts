import * as v from 'valibot';

export const breadcrumbsItemSchema = v.object({
  title: v.string(),
  url: v.optional(v.string()),
});

export type TBreadcrumbsItem = v.InferOutput<typeof breadcrumbsItemSchema>;
