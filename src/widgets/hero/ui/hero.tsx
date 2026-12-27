import cx from 'classix';
import { getTranslations as getTranslation } from 'next-intl/server';
import { metaObject } from '@/app-layer/config/meta';
import { getBookingLoginPath, ROUTE_PATH } from '@/app-layer/config/routes';
import heroImage from '@/assets/img/hero-haircut.png';
import { IconsArray } from '@/shared/enums/icons';
import { Button } from '@/shared/ui/button';
import { Icon } from '@/shared/ui/icon';
import { ULink } from '@/shared/ui/link';
import { Picture } from '@/shared/ui/picture';

export const Hero: FCClass = async ({ className }) => {
  const t = await getTranslation('home');
  const common = await getTranslation('common');

  return (
    <section className={cx('relative isolate flex h-svh flex-col bg-black-200', className)}>
      <Picture src={heroImage.src} fill noLazy sizes="(min-width: 1024px) 100vw, 1024px" alt="" className="-z-10" />
      <div
        className={cx(
          'container flex flex-1 flex-col gap-32 bg-black-200-13 pt-65 pb-34',
          '[@media(height<380px)]:gap-10 [@media(height<380px)]:pb-16',
          't:pt-69 t:pb-62',
          'd:pt-79 d:pb-50',
        )}
      >
        <h1 className="mx-3 mt-40 t:mx-6 d:mx-12">
          <span className="sr-only">{metaObject.title}</span>
          <Icon icon={IconsArray.logoHero} className="aspect-1318/184 h-auto w-full" aria-hidden />
        </h1>
        <p className="t5 mx-auto mt-auto max-w-250 text-center d:max-w-330">{t('tagline')}</p>
        <Button href={getBookingLoginPath()} className="t:hidden">
          {common('book')}
        </Button>
        <div className="absolute inset-x-container bottom-26 hidden items-end justify-between t:flex">
          <ULink href={ROUTE_PATH.studio} aria-label={common('about')} className="w-44">
            <Icon icon={IconsArray.arrow} width={32} height={32} aria-hidden />
          </ULink>
          <span className="t4 mb-10">{t('schedule')}</span>
        </div>
      </div>
    </section>
  );
};
