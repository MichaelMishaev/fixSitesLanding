import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "./i18n";

const title = "מיכאל | תיקון אתרי Wix ושיפור דפי נחיתה";
const description = "תיקון ממוקד לאתרי Wix ושיפור דפי נחיתה מיושנים או מבלבלים: מסר, UX, מובייל, קריאות לפעולה וטפסים — עם אבחון, היקף ומחיר לפני שמתחילים.";
const socialDescription = "אתר Wix או דף נחיתה נראים מיושנים או לא ברורים? מתקנים את מה שעוצר פניות.";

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
      alt: "תיקון אתרי Wix ושיפור דפי נחיתה לעסקים",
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
