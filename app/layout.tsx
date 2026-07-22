import type { Metadata } from "next";
import { cookies } from "next/headers";
import "./globals.css";
import { LanguageProvider, type SiteLanguage } from "./i18n";

const readLanguage = async (): Promise<SiteLanguage> => (await cookies()).get("site-language")?.value === "en" ? "en" : "he";

export async function generateMetadata(): Promise<Metadata> {
  const language = await readLanguage();
  const isEnglish = language === "en";
  const title = isEnglish ? "Michael | Focused Wix fixes for businesses" : "מיכאל | תיקוני וויקס ממוקדים לעסקים";
  const description = isEnglish
    ? "Focused fixes for leftover templates, inconsistent language and broken contact journeys on Wix sites — delivered within 48 hours at a fixed price."
    : "תיקון שאריות תבנית, ערבוב שפות ומסלולי קשר באתרי וויקס בתוך 48 שעות ובמחיר קבוע מראש.";
  const socialDescription = isEnglish
    ? "A stronger website without the elements holding it back — focused Wix improvements within 48 hours."
    : "אתר טוב, בלי מה שמחליש אותו — תיקוני וויקס ממוקדים בתוך 48 שעות.";

  return {
    metadataBase: new URL("https://michael-wix-fix.michaelmishaev.chatgpt.site"),
    title,
    description,
    icons: { icon: "/favicon.svg" },
    openGraph: {
      type: "website",
      locale: isEnglish ? "en_US" : "he_IL",
      alternateLocale: isEnglish ? ["he_IL"] : ["en_US"],
      url: "/",
      title,
      description: socialDescription,
      images: [{
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: isEnglish ? "A website before and after a focused improvement" : "השוואה בין אתר לפני ואחרי תיקון ממוקד",
      }],
    },
    twitter: { card: "summary_large_image", title, description: socialDescription, images: ["/og.png"] },
  };
}

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const initialLanguage = await readLanguage();
  const direction = initialLanguage === "he" ? "rtl" : "ltr";
  return (
    <html lang={initialLanguage} dir={direction}>
      <body><LanguageProvider initialLanguage={initialLanguage}>{children}</LanguageProvider></body>
    </html>
  );
}
