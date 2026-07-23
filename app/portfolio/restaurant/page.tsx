"use client";

import Link from "next/link";
import { LanguageSwitcher, useLanguage } from "../../i18n";
import { ConceptJourneyNav, RestaurantMenuExplorer, RestaurantReservationDemo } from "../ConceptExplorers";
import { PortfolioExperienceLayer } from "../PortfolioExperienceLayer";

export default function RestaurantConceptPage() {
  const { direction, t } = useLanguage();

  return (
    <main className="concept-page restaurant-page" dir={direction}>
      <div className="concept-progress" aria-hidden="true" />
      <aside className="concept-demo-bar" aria-label={t("הודעת דף קונספט")}><span><strong>{t("דף קונספט")}</strong> · {t("המחשה לתיק עבודות, לא אתר לקוח")}</span><div className="concept-demo-actions"><LanguageSwitcher /><Link href="/portfolio">{t("חזרה לתיק העבודות")}</Link><Link href="/#contact">{t("רוצים דף כזה?")}</Link></div></aside>
      <section className="restaurant-hero" id="top">
        <video className="restaurant-film" autoPlay muted loop playsInline preload="metadata" poster="/media/portfolio-restaurant-poster.webp" aria-hidden="true"><source src="/media/portfolio-restaurant.mp4" type="video/mp4" /></video>
        <header className="restaurant-nav"><nav aria-label={t("ניווט מסעדה")}><a href="#menu">{t("תפריט")}</a><a href="#story">{t("הסיפור")}</a></nav><strong>NURA</strong><a href="#reserve">{t("שומרים שולחן")}</a></header>
        <div className="restaurant-copy"><span>{t("מטבח ים־תיכוני · אש פתוחה · תל אביב")}</span><h1>{t("ערב שמתחיל")}<em>{t("בביס הראשון.")}</em></h1><div className="restaurant-bottom"><p>{t("תפריט עונתי שנבנה סביב חומרי גלם מקומיים, אש חיה ושולחן שמזמין להישאר עוד קצת.")}</p><a className="restaurant-reserve" href="#reserve">{t("שומרים שולחן")}<small>{t("לערב הקרוב ←")}</small></a></div></div>
      </section>
      <div className="restaurant-marquee" aria-hidden="true"><div>{["אש פתוחה", "חומרי גלם מקומיים", "תפריט עונתי", "יין טבעי", "אש פתוחה", "חומרי גלם מקומיים", "תפריט עונתי", "יין טבעי"].map((item, index) => <span key={`${item}-${index}`}>{t(item)}</span>)}</div></div>
      <ConceptJourneyNav
        className="restaurant-journey-nav"
        ariaLabel={t("קיצורי דרך בדף המסעדה")}
        context={t("תכננו את הערב")}
        items={[
          { href: "#menu", label: t("תפריט"), ariaLabel: t("מה אוכלים") },
          { href: "#experience", label: t("האווירה"), ariaLabel: t("איך הערב מרגיש") },
          { href: "#visit", label: t("מידע"), ariaLabel: t("מה חשוב לדעת לפני שמגיעים") },
          { href: "#reserve", label: t("הזמנה"), ariaLabel: t("שומרים שולחן") },
        ]}
      />
      <RestaurantMenuExplorer />
      <section className="restaurant-experience" id="experience">
        <div className="restaurant-experience-copy"><span>THE NURA EVENING</span><h2>{t("לא רק מה שמגיע לצלחת.")}<br /><em>{t("גם הקצב שביניהן.")}</em></h2><p>{t("העמוד עונה על השאלה שמבקרים באמת שואלים לפני הזמנה: איזה ערב מחכה לנו כאן?")}</p></div>
        <ol className="restaurant-evening-flow">
          <li><span>18:30</span><div><strong>{t("דרינק ראשון")}</strong><p>{t("בר פתוח, מוזיקה נמוכה ומשהו קטן מהמטבח.")}</p></div></li>
          <li><span>19:00</span><div><strong>{t("הצלחות נפתחות")}</strong><p>{t("מנות שמגיעות למרכז בקצב שמתאים לשולחן.")}</p></div></li>
          <li><span>20:30</span><div><strong>{t("האש נרגעת")}</strong><p>{t("קינוח, כוס אחרונה וזמן להישאר בלי שממהרים אתכם.")}</p></div></li>
        </ol>
        <div className="restaurant-chef-note"><span>{t("פתק מהמטבח")}</span><blockquote>{t("״אנחנו לא בונים תפריט סביב מנה אחת. אנחנו בונים ערב שיש לו התחלה, אמצע וסיבה להישאר.״")}</blockquote><small>{t("שף NURA · טקסט קונספטואלי")}</small></div>
      </section>
      <section className="restaurant-visit" id="visit">
        <div className="restaurant-visit-title"><span>BEFORE YOU ARRIVE</span><h2>{t("כל מה שצריך לדעת,")}<br />{t("לפני שיוצאים מהבית.")}</h2></div>
        <div className="restaurant-visit-grid">
          <article><span>01</span><h3>{t("שעות ומיקום")}</h3><p>{t("ערב בלבד · ראשון–שבת")}<br />{t("מרכז תל אביב · כתובת לדוגמה")}</p></article>
          <article><span>02</span><h3>{t("רגישויות ותזונה")}</h3><p>{t("מציינים רגישויות בזמן ההזמנה. הצוות חוזר אם נדרש תיאום נוסף.")}</p></article>
          <article><span>03</span><h3>{t("נגישות")}</h3><p>{t("כניסה ושירותים נגישים. אפשר לציין צורך במיקום שולחן מותאם.")}</p></article>
          <article><span>04</span><h3>{t("קבוצות")}</h3><p>{t("לשולחנות גדולים מוצע תפריט משותף כדי לשמור על קצב השירות.")}</p></article>
        </div>
      </section>
      <RestaurantReservationDemo />
      <section className="restaurant-faq" aria-labelledby="restaurant-faq-heading"><div><span>GOOD TO KNOW</span><h2 id="restaurant-faq-heading">{t("לפני ששומרים שולחן")}</h2></div><div><details><summary>{t("אפשר לעדכן את מספר האורחים?")}</summary><p>{t("באתר אמיתי, קישור האישור מאפשר לעדכן את ההזמנה עד למועד שמוגדר במדיניות המקום.")}</p></details><details><summary>{t("יש אפשרויות צמחוניות?")}</summary><p>{t("כן, מסמנים העדפה בזמן ההזמנה כדי שהמטבח יוכל להתכונן מראש.")}</p></details><details><summary>{t("כמה זמן נשמר השולחן?")}</summary><p>{t("משך השולחן מוצג לצד כל שעה זמינה, לפני האישור — בלי הפתעות אחרי ההזמנה.")}</p></details></div></section>
      <PortfolioExperienceLayer projectId="restaurant" />
      <section className="concept-footer-cta" id="concept-contact"><h2>{t("זהו דף קונספט. רוצים להפוך מבקרים להזמנות?")}</h2><Link href="/#contact">{t("בואו נבנה את הדף שלכם ←")}</Link></section>
    </main>
  );
}
