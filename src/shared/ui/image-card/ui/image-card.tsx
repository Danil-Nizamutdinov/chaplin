import cx from 'classix';
import { Link } from '@/shared/lib/i18n/navigation';
import { Picture } from '@/shared/ui/picture';

type TImageCardProps = {
  src: string;
  title: string;
  caption: string;
  href: string;
  sizes: string;
  disabled?: boolean;
  error?: boolean;
};

export const ImageCard: FCClass<TImageCardProps> = ({
  className,
  src,
  title,
  caption,
  href,
  sizes,
  disabled,
  error,
}) => {
  const classes = cx(
    'group block min-w-0 wrap-anywhere focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-beige-100',
    disabled && 'cursor-not-allowed text-grey-300',
    className,
  );

  const content = (
    <>
      <span className="relative block aspect-32/27 overflow-hidden bg-black-500">
        <Picture src={src} fill alt="" sizes={sizes} />
        <span
          aria-hidden
          className={cx(
            'absolute inset-0 transition-colors',
            disabled && 'bg-black-300/70',
            !disabled && error && 'bg-red-100/25',
            !disabled && !error && 'group-hover:bg-beige-100/12 group-active:bg-black-300/28',
          )}
        />
      </span>
      <span className="mt-19 block text-[1.0625rem]">{title}</span>
      <span className="mt-7 block text-sm/19 text-grey-100">{caption}</span>
    </>
  );

  if (disabled) {
    return <span role="link" aria-disabled="true" className={classes}>{content}</span>;
  }

  return <Link href={href} className={classes}>{content}</Link>;
};
