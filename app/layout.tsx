import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "./i18n";

const title = "מיכאל | תיקוני וויקס ממוקדים לעסקים";
const description = "תיקון שאריות תבנית, ערבוב שפות ומסלולי קשר באתרי וויקס בתוך 48 שעות ובמחיר קבוע מראש.";
const socialDescription = "אתר טוב, בלי מה שמחליש אותו — תיקוני וויקס ממוקדים בתוך 48 שעות.";

export const metadata: Metadata = {
  metadataBase: new URL("https://fixsites.maple-group.info"),
  title,
  description,
  icons: { icon: "/favicon.svg" },
  openGraph: {
    type: "website",
    locale: "he_IL",
    alternateLocale: ["en_US"],
    url: "/",
    title,
    description: socialDescription,
    images: [{
      url: "/og.png",
      width: 1200,
      height: 630,
      alt: "השוואה בין אתר לפני ואחרי תיקון ממוקד",
    }],
  },
  twitter: { card: "summary_large_image", title, description: socialDescription, images: ["/og.png"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="he" dir="rtl">
      <body><LanguageProvider initialLanguage="he">{children}</LanguageProvider></body>
    </html>
  );
}
