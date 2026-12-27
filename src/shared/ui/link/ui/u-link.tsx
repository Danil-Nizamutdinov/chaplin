import type { ComponentPropsWithoutRef, RefObject } from 'react';
import cx from 'classix';
import { Link } from '@/shared/lib/i18n/navigation';
import { LINK_SIZE, LINK_SIZE_MAP, type TLinkSize } from '../model/constants';

type TULinkProps = ComponentPropsWithoutRef<typeof Link> & {
  ref?: RefObject<HTMLAnchorElement | null>;
  size?: TLinkSize;
};

export const ULink: FCClass<TULinkProps> = ({
  href,
  size = LINK_SIZE.regular,
  className,
  children,
  ...props
}) => {
  const Component = href.startsWith('tel:') || href.startsWith('mailto:') ? 'a' : Link;

  return (
    <Component
      {...props}
      href={href}
      className={cx(
        'flex items-center transition-colors hover:text-beige-100 focus-visible:text-beige-100',
        LINK_SIZE_MAP[size],
        className,
      )}
    >
      {children}
    </Component>
  );
};
