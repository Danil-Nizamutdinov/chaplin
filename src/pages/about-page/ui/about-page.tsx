import type { Metadata } from 'next';
import { getTranslations as getTranslation } from 'next-intl/server';
import { metaObject } from '@/app-layer/config/meta';
import { Breadcrumbs } from '@/widgets/breadcrumbs';
import { About } from '@/widgets/about';

export const metadata: Metadata = {
  title: `О студии — ${metaObject.title}`,
  description: 'Адрес, часы работы и телефон барбершопа и салона красоты «Чаплин» на Чистопрудном бульваре в Москве.',
};

export default async function AboutPage() {
  const common = await getTranslation('common');

  return (
    <main>
      <Breadcrumbs current={common('about')} />
      <About />
    </main>
  );
}
