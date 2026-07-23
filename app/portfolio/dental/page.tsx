"use client";

import Link from "next/link";
import { LanguageSwitcher, useLanguage } from "../../i18n";
import { ConceptJourneyNav, DentalBookingDemo, DentalPathfinder } from "../ConceptExplorers";
import { PortfolioExperienceLayer } from "../PortfolioExperienceLayer";

export default function DentalConceptPage() {
  const { language, direction, t } = useLanguage();
  const arrow = language === "he" ? "←" : "→";

  return (
    <main className="concept-page dental-page" dir={direction}>
      <div className="concept-progress" aria-hidden="true" />
      <aside className="concept-demo-bar" aria-label={t("הודעת דף קונספט")}>
        <span><strong>{t("דף קונספט")}</strong> · {t("המחשה לתיק עבודות, לא אתר לקוח")}</span>
        <div className="concept-demo-actions"><LanguageSwitcher /><Link href="/portfolio">{t("חזרה לתיק העבודות")}</Link><Link href="/#contact">{t("רוצים דף כזה?")}</Link></div>
      </aside>
      <header className="dental-nav">
        <a className="dental-brand" href="#top"><i>{language === "he" ? "ל" : "L"}</i><span>LUMA<br />DENTAL</span></a>
        <nav aria-label={t("ניווט מרפאה")}><a href="#services">{t("טיפולים")}</a><a href="#approach">{t("הגישה שלנו")}</a><a className="dental-nav-cta" href="#appointment">{t("קביעת פגישה")}</a></nav>
      </header>
      <section className="dental-hero" id="top">
        <div className="dental-copy">
          <p className="dental-kicker">{t("רפואת שיניים רגועה ומדויקת")}</p>
          <h1>{t("החיוך שלכם.")}<em>{t("בקצב שלכם.")}</em></h1>
          <p>{t("מרפאת בוטיק שמחברת אבחון מתקדם, הסבר בגובה העיניים ותכנית טיפול שקופה — כדי שתדעו בדיוק מה הצעד הבא.")}</p>
          <div className="dental-actions"><a href="#appointment">{t("קובעים בדיקת התאמה ←")}</a><a href="#services">{t("מכירים את הטיפולים")}</a></div>
        </div>
        <div className="dental-media" aria-label={t("סביבת מרפאה רגועה")}>
          <video autoPlay muted loop playsInline preload="metadata" poster="/media/portfolio-dental-poster.webp" aria-hidden="true"><source src="/media/portfolio-dental.mp4" type="video/mp4" /></video>
          <div className="dental-orbit" />
          <div className="dental-float dental-float-one"><strong>{t("בדיקה ראשונה")}</strong><span>{t("45 דקות · ללא לחץ")}</span></div>
          <div className="dental-float dental-float-two"><strong>{t("תכנית שקופה")}</strong><span>{t("שלבים ועלויות מראש")}</span></div>
        </div>
        <div className="dental-proof" id="approach">
          <div><strong>{t("פחות אי־ודאות")}</strong><p>{t("מסבירים לפני שמתחילים ומחליטים יחד.")}</p></div>
          <div><strong>{t("סריקה דיגיטלית")}</strong><p>{t("אבחון נוח ומדויק.")}</p></div>
          <div><strong>{t("תכנית כתובה")}</strong><p>{t("מה עושים, מתי וכמה.")}</p></div>
          <div><strong>{t("ליווי אישי")}</strong><p>{t("כתובת אחת לאורך הדרך.")}</p></div>
        </div>
      </section>
      <ConceptJourneyNav
        className="dental-journey-nav"
        ariaLabel={t("קיצורי דרך בדף המרפאה")}
        context={t("במסלול הזה")}
        items={[
          { href: "#pathfinder", label: t("מתחילים"), ariaLabel: t("בחירת מטרת הפגישה") },
          { href: "#first-visit", label: t("ביקור ראשון"), ariaLabel: t("איך נראה ביקור ראשון") },
          { href: "#answers", label: t("שאלות"), ariaLabel: t("שאלות שמורידות חשש") },
          { href: "#appointment", label: t("קובעים בדיקה"), ariaLabel: t("מתחילים מבדיקה") },
        ]}
      />
      <DentalPathfinder />
      <section className="dental-services" id="services">
        <h2>{t("טיפול מקצועי שמרגיש אנושי.")}</h2>
        <div className="dental-service-grid">
          <article><span>01 · PREVENT</span><h3>{t("בדיקה ומניעה")}</h3><p>{t("אבחון מקיף, ניקוי ותכנית מעקב שמקדימה בעיות במקום לרדוף אחריהן.")}</p></article>
          <article><span>02 · RESTORE</span><h3>{t("שיקום אסתטי")}</h3><p>{t("פתרונות מדויקים שמכבדים את המראה הטבעי ואת בריאות הפה.")}</p></article>
          <article><span>03 · ALIGN</span><h3>{t("יישור שקוף")}</h3><p>{t("תכנון דיגיטלי, אבני דרך ברורות וליווי אישי לאורך התהליך.")}</p></article>
        </div>
      </section>
      <section className="dental-first-visit" id="first-visit">
        <div className="dental-section-heading"><span>FIRST VISIT / 45 MIN</span><h2>{t("כבר בביקור הראשון יודעים איפה עומדים.")}</h2><p>{t("המסלול מציג מראש מה יקרה בכל שלב, כדי להפחית אי־ודאות ולאפשר החלטה שקולה בלי לחץ.")}</p></div>
        <ol className="dental-visit-steps">
          <li><span>01</span><div><strong>{t("מתחילים בשיחה")}</strong><p>{t("מה מפריע, מה חשוב לכם ומה תרצו להבין לפני שמתקדמים.")}</p></div></li>
          <li><span>02</span><div><strong>{t("בודקים בעדינות")}</strong><p>{t("בדיקה קלינית וסריקה דיגיטלית לפי הצורך, עם הסבר תוך כדי.")}</p></div></li>
          <li><span>03</span><div><strong>{t("רואים את התמונה")}</strong><p>{t("עוברים יחד על הממצאים ומפרידים בין דחוף, מומלץ ואפשרי.")}</p></div></li>
          <li><span>04</span><div><strong>{t("יוצאים עם תכנית")}</strong><p>{t("שלבים, חלופות ועלויות כתובות — ההחלטה נשארת בידיים שלכם.")}</p></div></li>
        </ol>
        <aside className="dental-visit-note"><span>{t("מה להביא?")}</span><strong>{t("צילום קודם, רשימת תרופות וכל שאלה שיושבת לכם בראש.")}</strong><p>{t("אין צילום? בודקים יחד אם בכלל צריך.")}</p></aside>
      </section>
      <section className="dental-comfort" aria-labelledby="dental-comfort-heading">
        <div><span>CARE WITHOUT PRESSURE</span><h2 id="dental-comfort-heading">{t("אם דחיתם טיפול, אתם לא צריכים להתנצל.")}</h2></div>
        <div className="dental-comfort-grid">
          <article><span>01</span><h3>{t("קובעים סימן עצירה")}</h3><p>{t("מסכמים מראש איך עוצרים בכל רגע, ומתקדמים רק כשנוח וברור.")}</p></article>
          <article><span>02</span><h3>{t("מסבירים לפני פעולה")}</h3><p>{t("לא מפתיעים באמצע. יודעים מה עומד לקרות ומה החלופות.")}</p></article>
          <article><span>03</span><h3>{t("מחלקים לשלבים")}</h3><p>{t("אפשר להבין מה חשוב עכשיו ומה יכול להמתין, בלי להעמיס החלטה אחת גדולה.")}</p></article>
        </div>
      </section>
      <section className="dental-faq" id="answers">
        <div className="dental-section-heading"><span>ANSWERS BEFORE ACTION</span><h2>{t("שאלות טבעיות.")}<br />{t("תשובות ברורות.")}</h2></div>
        <div className="dental-faq-list">
          <details><summary>{t("האם חייבים להתחיל טיפול כבר בבדיקה?")}</summary><p>{t("לא. מטרת הבדיקה היא להבין את המצב ולקבל תכנית מסודרת. ממשיכים רק אחרי שעברתם על האפשרויות והרגשתם מוכנים.")}</p></details>
          <details><summary>{t("מתי יודעים כמה הטיפול יעלה?")}</summary><p>{t("אחרי האבחון מקבלים תכנית כתובה עם השלבים והעלויות הרלוונטיות, לפני שמתחייבים לטיפול.")}</p></details>
          <details><summary>{t("מה עושים אם יש לי פחד מטיפולי שיניים?")}</summary><p>{t("אומרים את זה כבר בשיחה הראשונה. בונים קצב מתאים, מסכמים סימן עצירה ומשאירים זמן לשאלות.")}</p></details>
          <details><summary>{t("אפשר להגיע לחוות דעת נוספת?")}</summary><p>{t("כן. מביאים מסמכים וצילומים קיימים, ומקבלים הסבר מסודר על הממצאים והחלופות האפשריות.")}</p></details>
        </div>
      </section>
      <DentalBookingDemo />
      <PortfolioExperienceLayer projectId="dental" />
      <section className="concept-footer-cta" id="concept-contact"><h2>{t("זהו דף קונספט. רוצים חוויה כזאת לעסק שלכם?")}</h2><Link href="/#contact">{t("בואו נבנה את הדף שלכם ←").replace("←", arrow)}</Link></section>
    </main>
  );
}
