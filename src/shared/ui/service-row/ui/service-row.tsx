import cx from 'classix';
import { IconsArray } from '@/shared/enums/icons';
import { Link } from '@/shared/lib/i18n/navigation';
import { Icon } from '@/shared/ui/icon';

type TServiceRowProps = {
  title: string;
  duration: string;
  price: string;
  href?: string;
};

export const ServiceRow: FCClass<TServiceRowProps> = ({ className, title, duration, price, href }) => {
  if (!href) {
    return (
      <div className={cx('t3 flex min-h-86 items-center gap-8 py-12', className)}>
        <span className="min-w-0 flex-1 wrap-anywhere">{title}</span>
        <span className="whitespace-nowrap">{duration}</span>
        <span className="whitespace-nowrap">{price}</span>
      </div>
    );
  }

  return (
    <Link
      href={href}
      className={cx(
        'flex min-h-84 items-center gap-16 border-t border-grey-400 py-12',
        'transition-colors hover:text-beige-100 focus-visible:text-beige-100',
        't:min-h-92',
        className,
      )}
    >
      <span className="min-w-0 flex-1 wrap-anywhere">
        <span className="t1 block">{title}</span>
        <span className="t4 mt-4 block text-grey-100">{duration}</span>
      </span>
      <span className="t2 whitespace-nowrap">{price}</span>
      <Icon icon={IconsArray.arrow} width={20} height={20} aria-hidden className="-rotate-135" />
    </Link>
  );
};
