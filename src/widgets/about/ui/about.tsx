import cx from 'classix';
import { getTranslations as getTranslation } from 'next-intl/server';
import { getPhoneHref, ROUTE_PATH } from '@/app-layer/config/routes';
import interiorImage from '@/assets/img/salon-interior.png';
import { Button } from '@/shared/ui/button';
import { LINK_SIZE, ULink } from '@/shared/ui/link';
import { PageSection } from '@/shared/ui/page-section';
import { Picture } from '@/shared/ui/picture';

export const About: FCClass = async ({ className }) => {
  const t = await getTranslation('about');
  const common = await getTranslation('common');
  const phone = common('phone');

  return (
    <PageSection title={common('about')} className={cx('', className)}>
      <div
        className={cx(
          'mt-47 flex flex-col gap-y-45 pb-70',
          't:mt-49 t:pb-106',
          'd:mt-55 d:flex-row d:justify-between d:pb-90',
        )}
      >
        <div className="relative min-h-334 t:min-h-448 d:w-9/16 d:min-h-582">
          <Picture src={interiorImage.src} alt={t('interior')} fill noLazy sizes="(min-width: 1280px) 56vw, 100vw" />
        </div>
        <section className="d:w-38/100">
          <h2 className="h4">{t('location')}</h2>
          <p className="t16 mt-36 t:mt-35 d:mt-24">
            {t('address')}
            <span className="block">{t('entrance')}</span>
          </p>
          <dl className="mt-45 border-t border-grey-400 pt-31 d:mt-38">
            <dt className="t4 text-grey-100 uppercase">{common('hours')}</dt>
            <dd className="t2 mt-21 d:mt-18">{t('schedule')}</dd>
            <dt className="t4 mt-59 text-grey-100 uppercase d:mt-57">{t('phone')}</dt>
            <dd className="mt-22 d:mt-20">
              <ULink href={getPhoneHref(phone)} size={LINK_SIZE.auto} className="t17 w-fit">{phone}</ULink>
            </dd>
          </dl>
          <Button href={ROUTE_PATH.booking} className="mt-62 w-full">{common('book')}</Button>
        </section>
      </div>
    </PageSection>
  );
};
