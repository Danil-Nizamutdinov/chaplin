import cx from 'classix';
import { getTranslations as getTranslation } from 'next-intl/server';

type TStudioProps = {
  mastersCount: number;
  servicesCount: number;
};

export const Studio: FCClass<TStudioProps> = async ({ className, mastersCount, servicesCount }) => {
  const t = await getTranslation('home');
  const common = await getTranslation('common');
  const stats = [
    { label: common('masters'), value: String(mastersCount).padStart(2, '0') },
    { label: common('services'), value: String(servicesCount).padStart(2, '0') },
    { label: common('hours'), value: t('hours') },
    { label: t('bonusLabel'), value: t('bonus') },
  ];

  return (
    <section
      id="studio"
      className={cx(
        'mt-24 flex min-h-414 flex-col justify-between gap-32 bg-black-400 px-16 pt-35 pb-20',
        't:mx-24 t:min-h-378 t:px-24 t:pt-25 t:pb-28',
        'd:min-h-436 d:px-44 d:pt-12',
        className,
      )}
    >
      <div className="grid gap-y-20 t:grid-cols-2">
        <h2 className="h3 max-w-276 t:mt-10 d:mt-14 d:max-w-480">{t('studio')}</h2>
        <p className="t13 max-w-320 text-grey-100 t:ml-14 d:max-w-450">{t('description')}</p>
      </div>
      <ul className="grid grid-cols-2 border-r border-b border-grey-400 t:grid-cols-4">
        {stats.map(({ label, value }) => (
          <li
            key={label}
            className={cx(
              'flex min-h-94 flex-col justify-between gap-8 border-t border-l border-grey-400 px-13 pt-13 pb-12',
              't:min-h-164 t:pt-28',
              'd:min-h-186 d:pt-16',
            )}
          >
            <span className="h5">{value}</span>
            <span className="t4 text-grey-100">{label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
};
