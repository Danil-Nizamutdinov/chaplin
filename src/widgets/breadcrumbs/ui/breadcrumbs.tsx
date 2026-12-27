import cx from 'classix';
import { getTranslations as getTranslation } from 'next-intl/server';
import { ROUTE_PATH } from '@/app-layer/config/routes';
import { LINK_SIZE, ULink } from '@/shared/ui/link';
import type { TBreadcrumbsItem } from '../model/schema';

type TBreadcrumbsProps = {
  items?: readonly TBreadcrumbsItem[];
  current: string;
};

const listItemProps = {
  itemScope: true,
  itemType: 'https://schema.org/ListItem',
  itemProp: 'itemListElement',
} as const;

export const Breadcrumbs: FCClass<TBreadcrumbsProps> = async ({ className, items = [], current }) => {
  const t = await getTranslation('common');
  const links = [{ title: t('home'), url: ROUTE_PATH.home }, ...items];
  let position = 0;

  return (
    <nav aria-label={t('breadcrumbs')} className={cx('t3 border-b border-grey-400', className)}>
      <ol
        itemScope
        itemType="https://schema.org/BreadcrumbList"
        className="container flex min-h-50 flex-wrap items-center gap-x-8 gap-y-4 py-10"
      >
        {links.map(({ title, url }) => {
          if (url) position += 1;

          return (
            <li key={url ?? title} {...(url && listItemProps)} className="flex min-w-0 items-center gap-8">
              {url
                ? (
                    <ULink href={url} size={LINK_SIZE.auto} itemProp="item" className="wrap-anywhere">
                      <span itemProp="name">{title}</span>
                    </ULink>
                  )
                : <span className="wrap-anywhere">{title}</span>}
              <span aria-hidden>/</span>
              {url && <meta itemProp="position" content={String(position)} />}
            </li>
          );
        })}
        <li {...listItemProps} aria-current="page" className="min-w-0 text-grey-100 wrap-anywhere">
          <span itemProp="name">{current}</span>
          <meta itemProp="position" content={String(position + 1)} />
        </li>
      </ol>
    </nav>
  );
};
