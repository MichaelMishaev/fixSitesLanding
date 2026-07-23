import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "./i18n";

const title = "מיכאל | אתרים, מערכות ואוטומציות לעסקים";
const description = "תכנון ופיתוח של אתרים, אפליקציות, דשבורדים, אוטומציות, אינטגרציות ופתרונות AI — לצד תיקונים ממוקדים למוצרים קיימים.";
const socialDescription = "אתר, מערכת או אוטומציה — מתכננים ובונים את המסלול שהעסק באמת צריך.";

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
      alt: "תכנון ופיתוח חוויות דיגיטליות לעסקים",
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
