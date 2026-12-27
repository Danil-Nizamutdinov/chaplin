import cx from 'classix';
import { getTranslations as getTranslation } from 'next-intl/server';
import { getBookingPath } from '@/app-layer/config/routes';
import type { TMasterDetails } from '@/entities/catalog';
import { ServiceList } from '@/entities/service';
import { Button } from '@/shared/ui/button';
import { PageSection } from '@/shared/ui/page-section';
import { Picture } from '@/shared/ui/picture';

type TMasterProfileProps = {
  master: TMasterDetails;
};

export const MasterProfile: FCClass<TMasterProfileProps> = async ({ className, master }) => {
  const t = await getTranslation('master');

  return (
    <PageSection title={master.name} className={cx('', className)}>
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
          <Button className="mt-27 w-full" href={getBookingPath({ master: master.id })}>
            {t('book', { name: master.name.split(' ')[0] })}
          </Button>
        </div>
      </div>
    </PageSection>
  );
};
