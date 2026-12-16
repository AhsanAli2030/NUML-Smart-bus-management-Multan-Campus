import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { ThemePresetProvider } from '@/components/theme-preset-provider';
import { Toaster } from '@/components/ui/sonner';
import { AppBoot, AppQueryProvider, AppThemeProvider, OfflineBanner, StudioBridge } from '@/appkit';
import { AccountBoot } from '@/appkit/account';
import { STUDIO_REV } from '@/app-gen/spec';
import './globals.css';
import '@/appkit/kit.css';
import '@/appkit/site/kit-classes.css';
import '@/app-gen/design.css';
import '@/portal/portal.css';

const appFont = localFont({ src: [{ path: './fonts/Figtree-300-900-normal.woff2', weight: '300 900', style: 'normal' }], variable: '--font-app', display: 'swap', fallback: ['sans-serif'] });
const headingFont = localFont({ src: [{ path: './fonts/Poppins-500-normal.woff2', weight: '500', style: 'normal' }, { path: './fonts/Poppins-600-normal.woff2', weight: '600', style: 'normal' }, { path: './fonts/Poppins-700-normal.woff2', weight: '700', style: 'normal' }], variable: '--font-heading', display: 'swap', fallback: ['sans-serif'] });

export const metadata: Metadata = {
  title: { default: "NUML Smart Bus Management System", template: "%s | NUML Smart Bus" },
  description: "Transport portal of the National University of Modern Languages, Multan Campus: bus routes, applications, digital bus cards and live bus tracking.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${appFont.variable} ${headingFont.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <body className="antialiased" data-studio-rev={STUDIO_REV} suppressHydrationWarning>
        <AppQueryProvider>
          <AppThemeProvider>
            <ThemePresetProvider>
              <AppBoot />
              <StudioBridge />
              {children}
              <OfflineBanner />
              <AccountBoot />
              <Toaster richColors />
            </ThemePresetProvider>
          </AppThemeProvider>
        </AppQueryProvider>
      </body>
    </html>
  );
}
