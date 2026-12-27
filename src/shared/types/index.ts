export type Locale = 'ru';

export type TSearchParams = Record<string, string | undefined>;

export type TParams = Promise<Record<string, string>>;

export type PropsPage = {
  params: Promise<{
    locale: string;
    slug?: string[];
  }>;
};

export type EnumObj<T extends object> = T[keyof T];
