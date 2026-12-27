import cx from 'classix';
import { getTranslations as getTranslation } from 'next-intl/server';
import { ROUTE_PATH } from '@/app-layer/config/routes';
import type { TMaster } from '@/entities/catalog';
import { ULink } from '@/shared/ui/link';
import { MastersSlider } from './masters-slider';

type THomeMastersProps = {
  masters: TMaster[];
};

export const HomeMasters: FCClass<THomeMastersProps> = async ({ className, masters }) => {
  const t = await getTranslation('home');
  const common = await getTranslation('common');

  return (
    <section className={cx('container mt-68 pb-92', 't:mt-102 t:pb-128', 'd:mt-94', className)}>
      <div className="flex items-center justify-between gap-12">
        <h2 className="h1">{common('masters')}</h2>
        <ULink href={ROUTE_PATH.masters} className="t2">{t('allMasters')}</ULink>
      </div>
      <MastersSlider masters={masters} className="mt-29 t:mt-37 d:mt-48" />
    </section>
  );
};
