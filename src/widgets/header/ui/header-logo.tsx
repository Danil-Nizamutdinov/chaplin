import cx from 'classix';
import { useTranslations as useTranslation } from 'next-intl';
import { ROUTE_PATH } from '@/app-layer/config/routes';
import { IconsArray } from '@/shared/enums/icons';
import { Icon } from '@/shared/ui/icon';
import { ULink } from '@/shared/ui/link';

type THeaderLogoProps = {
  onClick?: () => void;
};

export const HeaderLogo: FCClass<THeaderLogoProps> = ({ className, onClick }) => {
  const t = useTranslation('common');

  return (
    <ULink
      href={ROUTE_PATH.home}
      aria-label={t('home')}
      onClick={onClick}
      className={cx('', className)}
    >
      <Icon
        icon={IconsArray.logo}
        aria-hidden
        className={cx(
          'h-13 w-91',
          't:h-14 t:w-97',
          'd:h-17 d:w-119',
        )}
      />
    </ULink>
  );
};
