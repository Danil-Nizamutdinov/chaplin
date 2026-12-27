'use client';

import { useId, useState } from 'react';
import cx from 'classix';
import { useTranslations as useTranslation } from 'next-intl';
import shaveImage from '@/assets/img/service-shave.png';
import type { TService } from '@/entities/catalog';
import { Picture } from '@/shared/ui/picture';
import { Tabs } from '@/shared/ui/tabs';
import { ServiceList } from './service-list';

type TServicesProps = {
  services: TService[];
};

export const Services: FCClass<TServicesProps> = ({ className, services }) => {
  const t = useTranslation('services');
  const common = useTranslation('common');
  const panelId = useId();
  const [categoryId, setCategoryId] = useState('');
  const categories = new Map(services.map(({ category }) => [category.id, category]));
  const tabs = [
    { value: '', label: common('all'), panelId },
    ...Array.from(categories.values())
      .sort((a, b) => a.position - b.position)
      .map(category => ({ value: category.id, label: category.name, panelId })),
  ];
  const visible = services.filter(service => !categoryId || service.category.id === categoryId);

  return (
    <section className={cx('', className)} aria-label={common('services')}>
      <Tabs label={t('categories')} items={tabs} value={categoryId} onChange={setCategoryId} />
      <div
        id={panelId}
        role="tabpanel"
        aria-label={categories.get(categoryId)?.name ?? common('all')}
        className={cx(
          'mt-32 flex flex-col gap-y-26',
          'd:flex-row d:justify-between',
        )}
      >
        <div className="relative min-h-225 t:min-h-338 d:w-41/100 d:min-h-552">
          <Picture src={shaveImage.src} fill noLazy sizes="(min-width: 1280px) 41vw, 100vw" alt="" />
        </div>
        <ServiceList services={visible} className="d:w-15/28 d:self-start" />
      </div>
    </section>
  );
};
