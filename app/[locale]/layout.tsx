import '@/assets/styles';
import { interFonts, unboundedFonts } from '@/assets/fonts';
import { metaObject } from '@/app-layer/config/meta';
import { AppLayout } from '@/app-layer/layout';
import { loadMessages } from '@/shared/lib/i18n/loadMessages';
import { routing } from '@/shared/lib/i18n/routing';
import type { Metadata, Viewport } from 'next';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { notFound } from 'next/navigation';
import cx from 'classix';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export const metadata: Metadata = {
  icons: [
    {
      rel: 'icon',
      url: metaObject.favicon.src,
    },
  ],
  title: metaObject.title,
  description: metaObject.description,
};

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<any>;
}>) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const messages = await loadMessages(locale);

  return (
    <html lang="ru" className="has-[dialog:modal]:overflow-hidden">
      <NextIntlClientProvider locale={locale} messages={messages}>
        <body className={cx(interFonts.variable, unboundedFonts.variable)}>
          <AppLayout>{children}</AppLayout>
        </body>
      </NextIntlClientProvider>
    </html>
  );
}
