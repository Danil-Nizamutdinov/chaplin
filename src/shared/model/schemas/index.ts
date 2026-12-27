import * as v from 'valibot';
import { seoSchema } from './seo';

export const breadcrumbsItem = v.object({
  title: v.string(),
  url: v.optional(v.string()),
});

export const createConstructorPageSchema = <T extends v.GenericSchema>(contentSchema: T) => {
  return v.object({
    seo: v.optional(seoSchema),
    breadcrumbs: v.optional(v.array(breadcrumbsItem)),
    content: v.array(contentSchema),
  });
};
