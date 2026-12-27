import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations as getTranslation } from 'next-intl/server';
import { cache } from 'react';
import { is } from 'valibot';
import { metaObject } from '@/app-layer/config/meta';
import { ROUTE_PATH } from '@/app-layer/config/routes';
import { catalogIdSchema, getMaster } from '@/entities/catalog';
import { Breadcrumbs } from '@/widgets/breadcrumbs';
import { MasterProfile } from '@/widgets/master-profile';
import { MasterReviews } from '@/widgets/master-reviews';

type TMasterPageProps = {
  params: Promise<{ id: string }>;
};

const loadMaster = cache(async (id: string) => {
  if (!is(catalogIdSchema, id)) {
    notFound();
  }

  const master = await getMaster(id);
  if (!master) {
    notFound();
  }

  return master;
});

export async function createMetadata({ params }: TMasterPageProps): Promise<Metadata> {
  const { id } = await params;
  const master = await loadMaster(id);

  return {
    title: `${master.name}, ${master.category.name.toLowerCase()} — ${metaObject.title}`,
    description: master.bio,
  };
}

export default async function MasterPage({ params }: TMasterPageProps) {
  const { id } = await params;
  const [master, common] = await Promise.all([loadMaster(id), getTranslation('common')]);

  return (
    <main>
      <Breadcrumbs
        current={master.name}
        items={[{ title: common('masters'), url: ROUTE_PATH.masters }]}
      />
      <MasterProfile master={master} />
      <MasterReviews reviews={master.reviews} />
    </main>
  );
}
