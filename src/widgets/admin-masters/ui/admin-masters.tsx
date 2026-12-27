import cx from 'classix';
import { getTranslations as getTranslation } from 'next-intl/server';
import type { TMaster } from '@/entities/catalog';
import { MasterGrid } from '@/entities/master';
import { PageSection } from '@/shared/ui/page-section';

type TAdminMastersProps = {
  masters: TMaster[];
};

export const AdminMasters: FCClass<TAdminMastersProps> = async ({ className, masters }) => {
  const common = await getTranslation('common');

  return (
    <PageSection title={common('masters')} className={cx('pb-64', className)}>
      <MasterGrid masters={masters} className="mt-47 t:mt-49 d:mt-55" />
    </PageSection>
  );
};
