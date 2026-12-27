import cx from 'classix';
import { useTranslations as useTranslation } from 'next-intl';
import { formatVisit } from '@/shared/lib/date';
import type { TBookingDetails } from '../model/types';

type TBookingSummaryProps = {
  details: TBookingDetails;
  startsAt?: string;
  title?: string;
  bonusPoints?: number | null;
};

export const BookingSummary: FCClass<TBookingSummaryProps> = ({
  className,
  details,
  startsAt,
  title,
  bonusPoints,
  children,
}) => {
  const t = useTranslation('booking');
  const common = useTranslation('common');
  const { master, items, durationMinutes, totalPrice } = details;

  return (
    <section
      className={cx(
        'min-w-0 bg-black-500 px-16 pt-26 wrap-anywhere',
        't:px-24',
        children ? 'pb-24' : 'pb-13',
        className,
      )}
    >
      <h2 className="h4 flex min-h-24 items-center">{title ?? t('summary')}</h2>
      <div className="mt-26 border-b border-grey-400 pb-23">
        <div className="t2 flex min-h-24 flex-wrap items-center justify-between gap-8">
          <p>{master.name}</p>
          {bonusPoints != null && (
            <p className="text-beige-100">{t('points', { count: bonusPoints })}</p>
          )}
        </div>
        <p className="t4 mt-5 flex min-h-20 items-center text-grey-100">{master.category}</p>
      </div>
      <ul className="t19 border-b border-grey-400 pt-14 pb-19">
        {items.map(item => (
          <li key={item.serviceId} className="flex min-h-34 items-center justify-between gap-12">
            <span>{item.name}</span>
            <span className="whitespace-nowrap">{t('price', { amount: item.price })}</span>
          </li>
        ))}
        {!items.length && <li className="flex min-h-34 items-center text-grey-100">{t('choose')}</li>}
      </ul>
      <div className="mt-24 flex min-h-28 flex-wrap items-center justify-between gap-8">
        <p className="t2 text-grey-100">
          {t('total')}
          <span className="mx-12">/</span>
          {common('duration', { minutes: durationMinutes })}
        </p>
        <p className="h9">{t('price', { amount: totalPrice })}</p>
      </div>
      {startsAt && (
        <time dateTime={startsAt} className="t2 mt-8 flex min-h-24 items-center text-beige-100">
          {formatVisit(startsAt, durationMinutes)}
        </time>
      )}
      {children && <div className="mt-29">{children}</div>}
    </section>
  );
};
