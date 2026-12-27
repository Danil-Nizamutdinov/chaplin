import cx from 'classix';
import { getTranslations as getTranslation } from 'next-intl/server';

export const NotFound: FCClass = async ({ className }) => {
  const common = await getTranslation('common');

  return <div className={cx('', className)}>{common('notFound')}</div>;
};
