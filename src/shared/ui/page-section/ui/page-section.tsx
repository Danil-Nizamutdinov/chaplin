import cx from 'classix';

type TPageSectionProps = {
  title: string;
};

export const PageSection: FCClass<TPageSectionProps> = ({ className, title, children }) => (
  <section className={cx('container pt-34', 't:pt-47', 'd:pt-63', className)}>
    <h1 className="h1 wrap-anywhere">{title}</h1>
    {children}
  </section>
);
