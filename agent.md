# Правила разработки Chaplin

## Схемы и типы

Описывай данные через Valibot. Для схемы используй имя `nameSchema`, а тип результата `TName` выводи через `v.InferOutput`.

```ts
import * as v from 'valibot';

export const nameSchema = v.object({
  title: v.string(),
});

export type TName = v.InferOutput<typeof nameSchema>;
```

## Варианты компонентов

- Объявляй варианты в объекте с `as const` в `model/constants.ts`. Тип значений выводи через `EnumObj` из `@/shared/types`.
- Для сопоставления вариантов с классами или другими значениями используй `Record`. Включай все варианты и бери ключи из объекта констант.
- В пропсах задавай значение по умолчанию при деструктуризации. Для обращения к варианту используй константу.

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
