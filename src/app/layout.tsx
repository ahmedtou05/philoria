import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import "@fontsource/amiri/arabic-400.css";
import "@fontsource/amiri/arabic-700.css";
import "@fontsource/ibm-plex-sans-arabic/arabic-400.css";
import "@fontsource/ibm-plex-sans-arabic/arabic-600.css";
import "@fontsource/noto-naskh-arabic/arabic-400.css";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "فيلوريا | حيث تبدأ العوالم", template: "%s | فيلوريا" },
  description: "اقرأ روايات عربية أصلية، وتعرّف على كتّابها، أو شاركنا حكايتك.",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        <NextIntlClientProvider messages={await getMessages()}>{children}</NextIntlClientProvider>
      </body>
    </html>
  );
}
