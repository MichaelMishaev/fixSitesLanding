import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "מיכאל | תיקוני וויקס ממוקדים לעסקים",
  description: "תיקון שאריות תבנית, ערבוב שפות ומסלולי קשר באתרי וויקס בתוך 48 שעות ובמחיר קבוע מראש.",
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="he" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
