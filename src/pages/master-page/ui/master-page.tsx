import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations as getTranslation } from 'next-intl/server';
import { cache } from 'react';
import { is } from 'valibot';
import cx from 'classix';
import { metaObject } from '@/app-layer/config/meta';
import { getBookingLoginPath, ROUTE_PATH } from '@/app-layer/config/routes';
import { catalogIdSchema, getMaster } from '@/entities/catalog';
import { Button } from '@/shared/ui/button';
import { Picture } from '@/shared/ui/picture';
import { Breadcrumbs } from '@/widgets/breadcrumbs';
import { MasterReviews } from '@/widgets/master-reviews';
import { ServiceList } from '@/widgets/services';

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
  const [master, t, common] = await Promise.all([
    loadMaster(id),
    getTranslation('master'),
    getTranslation('common'),
  ]);

  return (
    <main>
      <Breadcrumbs
        current={master.name}
        items={[{ title: common('masters'), url: ROUTE_PATH.masters }]}
      />
      <div className="container pt-34 t:pt-47 d:pt-63">
        <h1 className="h1 wrap-anywhere">{master.name}</h1>
        <div
          className={cx(
            'mt-47 flex flex-col gap-y-33',
            't:mt-49 t:flex-row t:items-start t:justify-between',
            'd:mt-55',
          )}
        >
          <div className="relative aspect-25/29 w-full t:w-45/100 d:w-44/100">
            <Picture src={master.photo} alt={master.name} fill noLazy sizes="(min-width: 768px) 44vw, 100vw" />
          </div>
          <div className="pt-3 t:w-51/100 d:w-1/2">
            <p className="t4 text-beige-100 uppercase">
              {master.category.name}
              <span className="mx-20">/</span>
              {t('experience', { years: master.experienceYears })}
            </p>
            <p className="t15 mt-20 max-w-320 d:mt-2 d:max-w-480">{master.bio}</p>
            <ServiceList services={master.services} master={master.id} className="mt-42 d:mt-26" />
            <Button className="mt-27 w-full" href={getBookingLoginPath({ master: master.id })}>
              {t('book', { name: master.name.split(' ')[0] })}
            </Button>
          </div>
        </div>
        <MasterReviews reviews={master.reviews} className="mt-64 d:mt-62" />
      </div>
    </main>
  );
}
