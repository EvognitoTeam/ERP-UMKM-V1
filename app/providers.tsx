'use client';

import { ThemeProvider } from './components/ThemeProvider';
import { ToastProvider } from './components/ToastProvider';
import { NextIntlClientProvider } from 'next-intl';

export function Providers({
  children,
  locale,
  messages, // <-- Terima messages dari props
}: {
  children: React.ReactNode;
  locale: string;
  messages: any; // Tipenya bisa AbstractIntlMessages, tapi 'any' lebih simpel
}) {
  // TIDAK ADA LAGI useMessages() DI SINI

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <ThemeProvider
        attribute="class"
        defaultTheme="system"
        enableSystem
        disableTransitionOnChange
      >
        <ToastProvider />
        {children}
      </ThemeProvider>
    </NextIntlClientProvider>
  );
}