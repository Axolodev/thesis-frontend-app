import { ThemeProvider } from '@mui/material';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter';
import CssBaseline from '@mui/material/CssBaseline';
import { NextIntlClientProvider } from 'next-intl';
import { getLocale } from 'next-intl/server';
import { getTranslations } from 'next-intl/server';
import { Inter, Lato } from 'next/font/google';

import ReactQueryProvider from '@/components/Providers/ReactQueryProvider';
import SessionProvider from '@/components/Providers/SessionProvider';
import theme from '@/theme';

const latoBase = Lato({
  variable: '--font-lato',
  subsets: ['latin'],
  weight: ['300', '400', '700'],
});

const interBase = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
});

export async function generateMetadata() {
  const locale = await getLocale();
  const t = await getTranslations({
    locale,
    namespace: 'ui.page',
  });

  return {
    title: { default: t('title.default'), template: t('title.template') },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getLocale();

  return (
    <html lang={locale}>
      <body className={`${latoBase.variable} ${interBase.variable}`}>
        <AppRouterCacheProvider>
          <CssBaseline />

          <SessionProvider>
            <ReactQueryProvider>
              <NextIntlClientProvider>
                <ThemeProvider theme={theme}>{children}</ThemeProvider>
              </NextIntlClientProvider>
            </ReactQueryProvider>
          </SessionProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
