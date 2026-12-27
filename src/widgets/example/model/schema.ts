import * as v from 'valibot';

export const exampleComponentSchema = v.partial(v.object({
  title: v.string(),
  description: v.string(),
}));

export type TExampleComponent = v.InferOutput<typeof exampleComponentSchema>;
