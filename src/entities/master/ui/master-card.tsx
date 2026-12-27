import cx from 'classix';
import { useTranslations as useTranslation } from 'next-intl';
import { getMasterPath } from '@/app-layer/config/routes';
import type { TMaster } from '@/entities/catalog';
import { IconsArray } from '@/shared/enums/icons';
import { Icon } from '@/shared/ui/icon';
import { ULink } from '@/shared/ui/link';
import { Picture } from '@/shared/ui/picture';

type TMasterCardProps = {
  master: TMaster;
};

export const MasterCard: FCClass<TMasterCardProps> = ({ className, master }) => {
  const common = useTranslation('common');

  return (
    <ULink href={getMasterPath(master.id)} className={cx('flex-col wrap-anywhere', className)}>
      <span className="relative aspect-25/28 w-full bg-black-500">
        <Picture
          src={master.photo}
          alt=""
          fill
          sizes="(min-width: 1280px) 25vw, (min-width: 768px) 50vw, 100vw"
        />
      </span>
      <span className="t12 mt-11 flex w-full items-center justify-between gap-12">
        {master.name}
        <Icon icon={IconsArray.arrow} width={22} height={22} aria-hidden className="-rotate-135" />
      </span>
      <span className="t3 mt-4 w-full text-grey-100">
        {master.category.name}
        <span className="mx-12">/</span>
        {common('priceFrom', { price: master.priceFrom })}
      </span>
    </ULink>
  );
};
