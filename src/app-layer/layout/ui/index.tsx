import type { TCommonSchema } from '@/app-layer/model/common';

export const Layout: FCClass<TCommonSchema> = ({
  header,
  footer,
  children,
}) => {
  return (
    <>
      {header && (
        <header>{header.title}</header>
      )}

      {children}

      {footer && (
        <footer>{footer.title}</footer>
      )}
    </>
  );
};
