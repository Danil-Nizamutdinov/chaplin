import type { ComponentProps, ComponentPropsWithRef } from 'react';
import cx from 'classix';
import { Link } from '@/shared/lib/i18n/navigation';
import {
  BUTTON_SIZE,
  BUTTON_SIZE_MAP,
  BUTTON_VARIANT,
  BUTTON_VARIANT_MAP,
  type TButtonSize,
  type TButtonVariant,
} from '../model/constants';

type TButtonProps = {
  variant?: TButtonVariant;
  size?: TButtonSize;
} & (
  | (ComponentPropsWithRef<'button'> & { href?: never })
  | ComponentProps<typeof Link>
);

export const Button: FCClass<TButtonProps> = ({
  className,
  variant = BUTTON_VARIANT.primary,
  size = BUTTON_SIZE.regular,
  children,
  ...props
}) => {
  const classes = cx(
    'inline-flex max-w-full cursor-pointer items-center justify-center gap-8 border text-center text-base/22 wrap-anywhere',
    'transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-beige-100',
    'disabled:cursor-not-allowed disabled:border-grey-400 disabled:bg-black-500 disabled:text-grey-100',
    'not-disabled:hover:border-transparent not-disabled:hover:bg-beige-100 not-disabled:hover:text-black-300',
    'not-disabled:active:border-transparent not-disabled:active:bg-grey-100 not-disabled:active:text-black-300',
    BUTTON_VARIANT_MAP[variant],
    BUTTON_SIZE_MAP[size],
    className,
  );

  if (typeof props.href === 'string') {
    return <Link {...props} className={classes}>{children}</Link>;
  }

  return <button type="button" {...props} className={classes}>{children}</button>;
};
