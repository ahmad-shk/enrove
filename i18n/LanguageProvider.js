"use client";
import { NextIntlClientProvider } from 'next-intl';

export default function LanguageProvider({ children, messages, locale }) {
  return (
    <NextIntlClientProvider messages={messages} locale={locale}>
      {children}
    </NextIntlClientProvider>
  );
}
