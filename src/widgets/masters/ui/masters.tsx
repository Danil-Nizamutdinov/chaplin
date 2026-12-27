'use client';

import { useId, useState } from 'react';
import cx from 'classix';
import { useTranslations as useTranslation } from 'next-intl';
import type { TMaster } from '@/entities/catalog';
import { Tabs } from '@/shared/ui/tabs';
import { MasterGrid } from './master-grid';

type TMastersProps = {
  masters: TMaster[];
};

export const Masters: FCClass<TMastersProps> = ({ className, masters }) => {
  const t = useTranslation('masters');
  const common = useTranslation('common');
  const panelId = useId();
  const [specialty, setSpecialty] = useState('');
  const specialties = new Set(masters.map(master => master.category.specialty));
  const tabs = [
    { value: '', label: common('all'), panelId },
    ...Array.from(specialties, value => ({ value, label: t(value), panelId })),
  ];
  const visible = masters.filter(master => !specialty || master.category.specialty === specialty);
  const review = visible.flatMap(master => master.reviews).find(item => item.text);

  return (
    <section className={cx('', className)} aria-label={common('masters')}>
      <Tabs label={t('specialties')} items={tabs} value={specialty} onChange={setSpecialty} />
      <div id={panelId} role="tabpanel" aria-label={specialty ? t(specialty) : common('all')} className="mt-32">
        <MasterGrid masters={visible} className="grid-cols-1 t:grid-cols-2 d:grid-cols-4" />
        {review?.text && (
          <section
            className={cx(
              'mt-36 border-t border-grey-400 pt-48',
              't:pt-44',
              'd:pt-36',
            )}
          >
            <h2 className="h2">{common('reviews')}</h2>
            <figure className="mt-39 t:mt-45 d:mt-30">
              <blockquote className="t14">{common('quote', { text: review.text })}</blockquote>
              <figcaption className="t2 mt-27 text-grey-100 t:mt-35 d:mt-29">
                {review.author}
                {review.services.length > 0 && (
                  <>
                    <span className="mx-12">/</span>
                    {review.services.join(', ')}
                  </>
                )}
              </figcaption>
            </figure>
          </section>
        )}
      </div>
    </section>
  );
};
