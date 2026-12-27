import { getCurrentUser } from '@/entities/user/server';
import { logout } from '@/features/auth/server';
import { Footer } from '@/widgets/footer';
import { Header } from '@/widgets/header';

export const AppLayout: FCClass = async ({ children }) => {
  const user = await getCurrentUser();
  const account = user ? { role: user.role, logoutAction: logout } : undefined;
  const footer = <Footer className="mt-auto" />;

  return (
    <>
      <Header account={account} menuFooter={footer} />
      {children}
      {footer}
    </>
  );
};
