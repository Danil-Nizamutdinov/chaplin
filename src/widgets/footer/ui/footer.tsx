import cx from 'classix';
import { getTranslations as getTranslation } from 'next-intl/server';
import { getPhoneHref } from '@/app-layer/config/routes';
import { ULink } from '@/shared/ui/link';

export const Footer: FCClass = async ({ className }) => {
  const t = await getTranslation('footer');
  const common = await getTranslation('common');
  const phone = common('phone');

  return (
    <footer className={cx('container t4 shrink-0 pt-2', className)}>
      <div className="flex min-h-76 flex-wrap items-center justify-between gap-12 border-t border-grey-400">
        <span className="text-grey-100">{t('copyright', { year: new Date().getFullYear() })}</span>
        <ULink href={getPhoneHref(phone)}>{phone}</ULink>
      </div>
    </footer>
  );
};
