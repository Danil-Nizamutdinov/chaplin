import cx from 'classix';
import { useTranslations as useTranslation } from 'next-intl';
import type { TMaster } from '@/entities/catalog';
import { MasterCard } from './master-card';

type TMasterGridProps = {
  masters: TMaster[];
};

export const MasterGrid: FCClass<TMasterGridProps> = ({ className, masters }) => {
  const t = useTranslation('masters');

  return (
    <ul className={cx('grid gap-x-16 gap-y-36', className)}>
      {masters.map(master => (
        <li key={master.id} className="min-w-0">
          <MasterCard master={master} />
        </li>
      ))}
      {!masters.length && <li className="t2 text-grey-100">{t('empty')}</li>}
    </ul>
  );
};
