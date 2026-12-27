# Chaplin Development Guidelines

## Git Commands

Do not run any Git command without the user's explicit permission in chat. This applies to both read-only commands and commands that modify the repository, including `git status`, `git diff`, `git add .`, `git commit`, `git clone`, and `git push`.

If you need to run a Git command, show the exact command in chat, explain why you need it, and wait for approval. Run only the commands the user has approved.

## Module Structure and Public Exports

- Give each module under `entities`, `features`, `widgets`, and `shared/ui` its own root `index.ts`.
- Keep request functions in `api/api.ts`, schemas and types in `model/`, and components in `ui/`. Create only the folders the module needs.
- Use explicit named re-exports in `index.ts` for symbols used outside the module. Avoid `export *` and keep internal helpers and types private.
- Import through the module root from outside, for example `import { getServices, serviceFiltersSchema } from '@/entities/catalog';`.
- Inside the module, use relative imports between files. Avoid importing from the module's own `index.ts` to prevent circular dependencies.
- A module that re-exports server-only code is server-only. If client components need some of its exports, move server-only exports to a separate `server.ts` entry point and keep `index.ts` safe for clients.

## Schemas and Types

Define data schemas with Valibot. Follow the `nameSchema` naming pattern and use `v.InferOutput` to infer the output type `TName`.

```ts
import * as v from 'valibot';

export const nameSchema = v.object({
  title: v.string(),
});

export type TName = v.InferOutput<typeof nameSchema>;
```

## Component Variants

- Define variants in `model/constants.ts` as an object with `as const`. Use `EnumObj` from `@/shared/types` to derive the union of its values.
- Use `Record` to map variants to CSS classes or other values. Include every variant and use the values from the constants object as keys.
- Set default values when destructuring props. Refer to each variant by its constant.

```tsx
import type { EnumObj } from '@/shared/types';

export const NAME_SPACE = {
  variant: 'variant',
  varint: 'varint',
  varint_variant: 'varint_variant',
} as const;

export type TTNameSpace = EnumObj<typeof NAME_SPACE>;

const NAME_MAP: Record<TTNameSpace, string> = {
  [NAME_SPACE.variant]: 'text-left',
  [NAME_SPACE.varint]: 'text-center',
  [NAME_SPACE.varint_variant]: 'text-right',
};

type TNameProps = {
  name?: TTNameSpace;
};

export const Name: FCClass<TNameProps> = ({
  name = NAME_SPACE.variant,
  children,
}) => (
  <div className={NAME_MAP[name]}>{children}</div>
);
```

## Responsive Layout

Follow the designs for viewport widths of 360, 768, and 1440 px. Use the viewport height specified in the task or shown in the corresponding design.

1. Preserve the font family, size, weight, line height, and all other typography settings unless the user explicitly requests a change. Do not change global typography to adjust a single section.

2. Adjust the dimensions of sections, cards, and images, along with spacing, positioning, and wrapping. Do not rewrite text or change data to fit the layout. Do not insert `<br>` tags to force line breaks.

3. Use a mobile-first approach. Apply unprefixed classes on mobile, `t:` from 768 px, and `d:` on desktop. Override mobile styles with `t:` or `d:` when needed. Do not use `max-t:`.

4. For short class lists, use a plain string in `className`. For longer lists, use `cx()` from `classix` and group classes by breakpoint.

   ```tsx
   <div
     className={cx(
       'px-16',
       't:px-40',
       'd:px-64',
     )}
   />
   ```

5. Check `src/shared/ui` for a suitable button, icon, or other component before creating one. Reuse existing components and their variants. For icons, use the `IconsArray` enum from `@/shared/enums/icons`.

6. Use existing variables and sizing tokens when they control the property you need to adjust. Avoid unnecessary overrides, wrappers, arbitrary Tailwind values, and `!important`.

7. Keep the DOM and visual order consistent with the source data whenever possible. Use `order`, item index checks, or URL content checks only when necessary.

8. Never adjust image or video cropping with `scale`, `translate`, `transform`, `transform-origin`, or changes to `object-position`.

9. When a task targets only mobile and tablet layouts, preserve the desktop layout. Keep existing animations, interactions, and scrolling behavior intact.

10. Evaluate the user's proposed implementation first. If it fits the task, use it. If another approach would be substantially better, explain it in chat before implementing it.

11. After layout changes, check the page in a browser at the specified viewport sizes. Verify that there is no horizontal overflow and that the affected elements work as intended. Run the relevant TypeScript and ESLint checks.
