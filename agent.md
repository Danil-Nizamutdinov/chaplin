# Chaplin Development Guidelines

## Git Commands

Do not run any Git command without the user's explicit permission in chat. This applies to both read-only commands and commands that modify the repository, including `git status`, `git diff`, `git add .`, `git commit`, `git clone`, and `git push`.

If you need to run a Git command, show the exact command in chat, explain why you need it, and wait for approval. Run only the commands the user has approved.

## Module Structure and Public Exports

- Do not add code comments.
- Give each module under `pages`, `entities`, `features`, `widgets`, and `shared/ui` its own root `index.ts`.
- Keep request functions in `api/api.ts`, schemas and types in `model/`, and components in `ui/`. Create only the folders the module needs.
- Reserve `index.ts` for explicit re-exports of symbols used outside the module. Avoid `export *` and keep internal helpers and types private.
- Name component files after the component in kebab-case. Do not put implementations in `index.ts` or `index.tsx`.
- Import through the module root from outside, for example `import { getServices, serviceFiltersSchema } from '@/entities/catalog';`.
- Inside the module, use relative imports between files. Avoid importing from the module's own `index.ts` to prevent circular dependencies.
- A module that re-exports server-only code is server-only. If client components need some of its exports, move server-only exports to a separate `server.ts` entry point and keep `index.ts` safe for clients.

## Widgets and Shared UI Components

These rules apply only to components in `src/widgets/` and `src/shared/ui/`. Pages and route files are exempt.

- Reuse `ULink` from `@/shared/ui/link` for text and icon links. Pass content as children and use `className` for spacing.
- Use arrow functions for every component. Type the component with the global `FCClass` or `FCClass<TProps>` when it has custom props.
- Always destructure `className` from props. `FCClass` already provides `className` and `children`.
- Apply `className` to the root element using `cx` from `classix`. Pass `className` last, after all base, responsive, and conditional classes. Use `cx('', className)` when there are no internal classes.

```tsx
import cx from 'classix';

export const Section: FCClass = ({ className, children }) => (
  <section className={cx('', className)}>{children}</section>
);
```

### Component Screenshots

- For every widget and shared UI component, place `readme.md` and `screen.png` in the module root next to `index.ts`, for example in `src/widgets/favorite/` or `src/shared/ui/button/`.
- Save a screenshot of the rendered component as `screen.png`. Update it when the component's appearance changes.
- In `readme.md`, use the component name as the H1 heading and embed the screenshot with the relative path `./screen.png`, following the pattern in `D:\code\domenic`.

Example `src/widgets/favorite/readme.md`

```md
# Favorite

![Favorite](./screen.png)
```

## Images

- Store static images chosen in frontend code in `src/assets/img/`. Import them directly, for example `import heroImage from '@/assets/img/hero-haircut.png';`.
- For images supplied by the API or database, use the returned URL or path. Keep files referenced by paths such as `/images/master-anton.png` in `public/images/`. Do not duplicate them in `src/assets/img/`.
- Keep SVG icons and logos in `src/assets/svg/` and use the existing sprite and `IconsArray`.

## Frontend Pages Without Builder

Follow the `FavoritesPage` pattern in `D:\code\domenic` (`app/[locale]/favorites/page.tsx` and `src/pages/favorites/`). Adapt it to Chaplin as follows.

- Place site routes directly under `app/[locale]/` without a separate route group. Use `app/[locale]/page.tsx` for the home page and `app/[locale]/<route>/page.tsx` for other pages. Keep the shared `AppLayout` in `app/[locale]/layout.tsx`. Do not use `BuilderPage` or a block registry.
- Define site paths once in `ROUTE_PATH` in `src/app-layer/config/routes.ts`. Keep helpers for dynamic links in the same file. Use these exports for links, redirects, and pathname checks throughout the site.
- Keep each route's `page.tsx` focused on routing and metadata. Import the page through `@/pages/<name>-page` and export it as the default.
- Match the page module name and the component filename. For example, implement `FavoritePage` in `src/pages/favorite-page/ui/favorite-page.tsx`. Compose the page inside `<main>` using the relevant widgets.
- In `src/pages/<name>-page/index.ts`, re-export the page as the default and explicitly re-export only the metadata, helpers, or types used outside the module.
- Use existing entity APIs such as `@/entities/catalog` for data. Add page-specific `api/` and `model/` folders only when needed. Skip empty schemas and placeholder requests.
- Keep static SEO titles and descriptions in the frontend as a typed Next.js `metadata` object. Reuse the site defaults from `src/app-layer/config/meta.ts`. For dynamic pages, delegate `generateMetadata` to the page module's `createMetadata` helper and reuse the page's data source. Avoid a separate SEO endpoint.

Example public exports for `src/pages/services-page/index.ts`

```ts
export { default, metadata } from './ui/services-page';
```

Example route for `app/[locale]/services/page.tsx`

```tsx
import ServicesPage, { metadata } from '@/pages/services-page';

export { metadata };
export default ServicesPage;
```

## Page Composition and Layer Responsibilities

- A page owns metadata, route parameters, access checks, redirects, data loading, and widget composition. Render only widgets inside a single `<main>`. Pass data and navigation values as props.
- Keep all layout and styling inside widgets. Pages must not contain headings, containers, grids, forms, buttons, links, or `className` props. Render `Breadcrumbs` as a separate widget.
- A widget owns a complete section, including its heading, responsive spacing, and controls. Compose independent widgets at page level. Do not import one widget into another.
- Keep user actions and interactive workflows such as sign-in and registration in `features`. Keep reusable domain components such as `MasterCard`, `MasterGrid`, and `ServiceList` in `entities`.
- Put reusable presentation and layout components such as `PageSection` and `AuthPanel` in `shared/ui`. Pass content through props and `children`. Use these components inside widgets.
- Keep helpers and components used by only one widget private to its module.

## Translations

- Store translations in `src/data/<locale>/`. Name each JSON file after the page or feature that uses it. For example, put Russian translations for the favorites page in `src/data/ru/favorites.json`.
- Put translations shared across pages in `src/data/<locale>/common.json`. Reuse shared keys instead of duplicating them in page files.
- The loader uses the filename without `.json` as the namespace. Use `favorites` for `favorites.json` and `common` for `common.json`.
- Use the singular aliases below for the `next-intl` imports.

In async Server Components, call `await getTranslation` inside the component.

```tsx
import { getTranslations as getTranslation } from 'next-intl/server';
import { getMasters } from '@/entities/catalog';
import { BookingCta } from '@/widgets/booking-cta';
import { Breadcrumbs } from '@/widgets/breadcrumbs';
import { Masters } from '@/widgets/masters';

export default async function MastersPage() {
  const [masters, t] = await Promise.all([getMasters(), getTranslation('common')]);

  return (
    <main>
      <Breadcrumbs current={t('masters')} />
      <Masters masters={masters} />
      <BookingCta />
    </main>
  );
}
```

In Client Components, call `useTranslation` at the top level of the component.

```tsx
'use client';

import cx from 'classix';
import { useTranslations as useTranslation } from 'next-intl';

export const CloseButton: FCClass = ({ className }) => {
  const t = useTranslation('common');

  return <button type="button" className={cx('', className)}>{t('close')}</button>;
};
```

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
import cx from 'classix';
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
  className,
  children,
}) => (
  <div className={cx(NAME_MAP[name], className)}>{children}</div>
);
```

## Responsive Layout

Follow the designs for viewport widths of 360, 768, and 1440 px. Use the viewport height specified in the task or shown in the corresponding design.

1. Use only the typography classes defined in `src/assets/styles/typography.scss` (such as `h1`, `t1`, or `cta`). If no class matches the design across all breakpoints, add a new numbered `h` or `t` style there with its responsive sizes. Do not set or override font size, family, weight, line height, or letter spacing in components with Tailwind utilities, inline styles, or local CSS. Keep existing typography styles unchanged unless the user explicitly requests a change.

2. Adjust the dimensions of sections, cards, and images, along with spacing, positioning, and wrapping. Do not rewrite text or change data to fit the layout. Do not insert `<br>` tags to force line breaks.

3. Use a mobile-first approach. Apply unprefixed classes on mobile, `t:` from 768 px, and `d:` on desktop. Override mobile styles with `t:` or `d:` when needed. Do not use `max-t:`.

4. Always use `cx()` on the root element of widgets and shared UI components. Elsewhere, use a plain string for short static class lists. For longer lists, use `cx()` from `classix` and group classes by breakpoint.

   ```tsx
   <div
     className={cx(
       'px-16',
       't:px-40',
       'd:px-64',
       className,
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
