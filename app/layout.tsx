import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://michael-wix-fix.michaelmishaev.chatgpt.site"),
  title: "מיכאל | תיקוני וויקס ממוקדים לעסקים",
  description: "תיקון שאריות תבנית, ערבוב שפות ומסלולי קשר באתרי וויקס בתוך 48 שעות ובמחיר קבוע מראש.",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    type: "website",
    locale: "he_IL",
    url: "/",
    title: "מיכאל | תיקוני וויקס ממוקדים לעסקים",
    description: "אתר טוב, בלי מה שמחליש אותו — תיקוני וויקס ממוקדים בתוך 48 שעות.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "השוואה בין אתר לפני ואחרי תיקון ממוקד" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "מיכאל | תיקוני וויקס ממוקדים לעסקים",
    description: "אתר טוב, בלי מה שמחליש אותו — תיקוני וויקס ממוקדים בתוך 48 שעות.",
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="he" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
