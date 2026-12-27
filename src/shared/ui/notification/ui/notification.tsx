import cx from 'classix';
import { NOTIFICATION_MAP, NOTIFICATION_VARIANT, type TNotificationVariant } from '../model/constants';

type TNotificationProps = {
  variant?: TNotificationVariant;
};

export const Notification: FCClass<TNotificationProps> = ({
  className,
  variant = NOTIFICATION_VARIANT.neutral,
  children,
}) => (
  <div
    role={variant === NOTIFICATION_VARIANT.error ? 'alert' : 'status'}
    className={cx(
      't3 flex min-h-64 items-center border-l-3 bg-black-500 py-12 pr-14 pl-11 text-white-200 wrap-anywhere',
      NOTIFICATION_MAP[variant],
      className,
    )}
  >
    {children}
  </div>
);
