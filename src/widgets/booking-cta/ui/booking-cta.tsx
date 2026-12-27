import cx from 'classix';
import { getTranslations as getTranslation } from 'next-intl/server';
import { ROUTE_PATH } from '@/app-layer/config/routes';
import { IconsArray } from '@/shared/enums/icons';
import { Icon } from '@/shared/ui/icon';
import { ULink } from '@/shared/ui/link';

export const BookingCta: FCClass = async ({ className }) => {
  const t = await getTranslation('common');

  return (
    <ULink
      href={ROUTE_PATH.booking}
      className={cx(
        'cta mx-container min-h-106 justify-between gap-8 border-t border-grey-400',
        't:min-h-150',
        className,
      )}
    >
      {t('book')}
      <Icon icon={IconsArray.arrow} className="size-38 -rotate-135 t:size-68" aria-hidden />
    </ULink>
  );
};
