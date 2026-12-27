'use client';

import { useId, useState } from 'react';
import cx from 'classix';
import { useTranslations as useTranslation } from 'next-intl';
import type { TMaster } from '@/entities/catalog';
import { MasterGrid } from '@/entities/master';
import { PageSection } from '@/shared/ui/page-section';
import { Tabs } from '@/shared/ui/tabs';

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
  const [review] = visible
    .flatMap(master => master.reviews)
    .filter(item => item.text)
    .sort((a, b) => (b.createdAt ?? '').localeCompare(a.createdAt ?? ''));

  return (
    <PageSection title={common('masters')} className={cx('pb-52', 't:pb-87', 'd:pb-86', className)}>
      <Tabs
        label={t('specialties')}
        items={tabs}
        value={specialty}
        onChange={setSpecialty}
        className="mt-47 t:mt-49 d:mt-55"
      />
      <div id={panelId} role="tabpanel" aria-label={specialty ? t(specialty) : common('all')} className="mt-32">
        <MasterGrid masters={visible} />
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
              <blockquote className="t14 wrap-anywhere">{common('quote', { text: review.text })}</blockquote>
              <figcaption className="t2 mt-27 text-grey-100 wrap-anywhere t:mt-35 d:mt-29">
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
    </PageSection>
  );
};
