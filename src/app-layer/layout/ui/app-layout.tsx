import { Footer } from '@/widgets/footer';
import { Header } from '@/widgets/header';

export const AppLayout: FCClass = ({ children }) => {
  const footer = <Footer className="mt-auto" />;

  return (
    <>
      <Header menuFooter={footer} />
      {children}
      {footer}
    </>
  );
};
