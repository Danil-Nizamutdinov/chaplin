# Chaplin

Проект на Next.js, TypeScript, Tailwind CSS и Valibot. Для работы с PostgreSQL используется Prisma.

## Установка и запуск

Версия Node.js указана в `.nvmrc`. Для новой установки создайте в PostgreSQL базу `chaplin` и укажите в `.env` строку `DATABASE_URL` по образцу из `.env.example`. Проверьте имя пользователя, пароль и порт. Если `.env` уже настроен, сохраните его.

```bash
npm ci
npm run db:check
npm run db:migrate
npm run db:seed
npm run dev
```

При установке зависимостей автоматически создаётся Prisma Client. Перед коммитом Husky запускает `npm run lint` и `npm run build`.

Главная страница открывается на [localhost:3000](http://localhost:3000). Она остаётся пустой, пока в `app/[locale]/(builder)/page.tsx` не переданы блоки через `content`.

## Структура проекта

```text
├── .husky/             # Git-хуки
├── app/[locale]/       # Маршруты и макеты Next.js
├── cli/                # Проверка базы данных и генератор SVG-спрайта
├── prisma/             # Схема, миграции и демонстрационные данные
├── public/             # Статические файлы
├── src/
│   ├── app-layer/      # Конфигурация блоков, схемы и макет приложения
│   ├── assets/         # Шрифты, стили, изображения и SVG
│   ├── data/           # JSON-файлы локализации
│   ├── entities/       # Запросы к каталогу и схемы фильтров
│   ├── pages/          # Компоненты страниц
│   ├── shared/         # Компоненты UI, хуки, хелперы и общие схемы
│   └── widgets/        # Блоки интерфейса
└── tests/              # Тесты Jest
```

## Команды

| Команда | Назначение |
| --- | --- |
| `npm run dev` | Запуск сервера разработки |
| `npm run db:check` | Проверка подключения через Prisma и вывод имени базы |
| `npm run db:migrate` | Применение готовых миграций PostgreSQL |
| `npm run db:seed` | Загрузка демонстрационных данных в локальную базу |
| `npm run build` | Сборка приложения |
| `npm start` | Запуск собранного проекта |
| `npm run lint` | Проверка TypeScript и TSX через ESLint |
| `npm run lint-fix` | Автоматическое исправление замечаний ESLint |
| `npm run test:unit` | Запуск тестов Jest |
| `npm test` | Тесты, проверка ESLint и сборка |
| `npm run sprites` | Сборка спрайта и генерация перечисления иконок |
| `npm run generate-openapi` | Генерация спецификации из зарегистрированных схем Valibot |

## API каталога

Маршруты доступны без авторизации. Цены указаны в рублях, длительность — в минутах. Поле `priceFrom` содержит минимальную цену с учётом выбранных фильтров.

| GET | Результат |
| --- | --- |
| `/api/services/` | Услуги с ценами по категориям мастеров и составом комплексов |
| `/api/services/?category=haircuts&master=anton-mironov` | Стрижки у выбранного мастера с его ценами |
| `/api/services/haircut-and-beard/` | Карточка комплекса |
| `/api/masters/` | Мастера с минимальными ценами и последним отзывом |
| `/api/masters/?specialty=barber&service=mens-haircut` | Барберы, которые выполняют мужскую стрижку |
| `/api/masters/anton-mironov/` | Профиль мастера, его услуги, цены и до пяти отзывов |

Каждый фильтр можно использовать отдельно. В демоданных есть категории `haircuts`, `beard`, `packages`, `styling` и специализации `barber`, `stylist`. Некорректный формат или повтор параметра возвращает HTTP 400, отсутствующая карточка — HTTP 404. При отсутствии совпадений список пуст.

## Окружение

Локальные настройки хранятся в `.env`. В `.env.example` оставляйте только примеры без реальных паролей.

| Переменная | Назначение |
| --- | --- |
| `DATABASE_URL` | Строка подключения к PostgreSQL для сервера и Prisma CLI |
| `DEBUG` | Флаг отладки |
| `VALIDATION_LOG_ENABLED` | Запись отчётов о проверке данных в `logs/api-*.log` |
| `VALIDATION_TERMINAL_LOG_ENABLED` | Вывод отчётов в терминал |
| `API_LOG_MAX_SIZE` | Максимальный размер файла журнала, например `20m` |
| `API_LOG_MAX_FILES` | Количество сохраняемых журналов |
| `YANDEX_MAP_KEY` | Ключ Яндекс Карт |

## Страницы и макеты

В проекте используется Next.js App Router. Для новой страницы создайте `app/[locale]/about/page.tsx`. Для русского языка по умолчанию эта страница будет доступна по адресу `/about`.

```text
app/[locale]/
├── (builder)/
│   ├── [...slug]/page.tsx   # Неизвестные адреса возвращают 404
│   ├── layout.tsx           # Общий макет
│   └── page.tsx             # Главная страница
├── layout.tsx               # Локализация и глобальные стили
└── not-found.tsx            # Страница 404
```

Для группы страниц с общим макетом можно создать папку `(static-page)` и добавить в неё `layout.tsx`. Скобки исключают имя папки из URL. Например, `app/[locale]/(static-page)/terms/page.tsx` соответствует адресу `/terms`.

## Блоки и схемы Valibot

Компонент `BuilderPage` в `src/pages/builder.tsx` принимает массив блоков с полями `type`, `uuid` и `data`. В качестве примера структуры виджета используйте `src/widgets/example`. Компоненты регистрируются в `src/app-layer/config/block-component.tsx`, схемы данных в `src/app-layer/config/block-schema.tsx`.

Общие схемы находятся в `src/shared/model/schemas`. Пример из `link.ts` описывает необязательные поля ссылки.

```ts
import * as v from 'valibot';

export const linkSchema = v.partial(v.object({
  title: v.string(),
  url: v.string(),
}));
```

Генератор OpenAPI читает экспорты `schemas` и `routes` из файлов `src/**/model/index.ts` и записывает результат в `openapi.yaml`.

## Иконки и спрайты

1. Добавьте SVG в `src/assets/svg`. Для имени файла используйте camelCase.
2. Выполните `npm run sprites`.
3. Используйте `Icon` из `@/shared/ui/icon`. Имена иконок берутся из `src/shared/enums/icons/index.ts`, спрайт из `public/icons/sprite.svg`.
