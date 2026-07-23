"use client";

import Link from "next/link";
import { LanguageSwitcher, useLanguage } from "../../i18n";
import { ArchitectureInquiryDemo, ArchitectureProjectExplorer, ConceptJourneyNav } from "../ConceptExplorers";
import { PortfolioExperienceLayer } from "../PortfolioExperienceLayer";

export default function ArchitectureConceptPage() {
  const { language, direction, t } = useLanguage();

  return (
    <main className="concept-page architecture-page" dir={direction}>
      <div className="concept-progress" aria-hidden="true" />
      <aside className="concept-demo-bar" aria-label={t("הודעת דף קונספט")}><span><strong>{t("דף קונספט")}</strong> · {t("המחשה לתיק עבודות, לא אתר לקוח")}</span><div className="concept-demo-actions"><LanguageSwitcher /><Link href="/portfolio">{t("חזרה לתיק העבודות")}</Link><Link href="/#contact">{t("רוצים דף כזה?")}</Link></div></aside>
      <section className="arch-hero" id="top"><aside className="arch-index"><span>STUDIO KAV / TLV</span><span>2026</span></aside><div className="arch-stage"><video className="arch-film" autoPlay muted loop playsInline preload="metadata" poster="/media/portfolio-architecture-poster.webp" aria-hidden="true"><source src="/media/portfolio-architecture.mp4" type="video/mp4" /></video><header className="arch-nav"><strong>KAV / {t("אדריכלות")}</strong><nav aria-label={t("ניווט סטודיו")}><a href="#projects">{t("פרויקטים")}</a><a href="#process">{t("תהליך")}</a><a href="#contact">{t("יצירת קשר")}</a></nav></header><div className="arch-copy"><span>{t("מרחבים פרטיים ומסחריים · תכנון מלא")}</span><h1>{t("פחות רעש.")}<br /><i>{t("יותר מרחב.")}</i></h1><p>{t("אנחנו מתכננים בתים, חללי עבודה ומבני אירוח דרך אור, חומר ותנועה — מהרעיון הראשון ועד הפרט האחרון.")}</p><a className="arch-cta" href="#contact">{t("מתאמים שיחת פרויקט")} <span>{language === "he" ? "←" : "→"}</span></a></div><div className="arch-scanner" /></div></section>
      <ConceptJourneyNav
        className="arch-journey-nav"
        ariaLabel={t("קיצורי דרך בדף הסטודיו")}
        context="Explore / KAV"
        items={[
          { href: "#projects", label: t("פרויקטים"), ariaLabel: t("עבודות נבחרות") },
          { href: "#case-study", label: t("מקרה בוחן") },
          { href: "#process", label: t("תהליך"), ariaLabel: t("איך עובדים") },
          { href: "#contact", label: t("התאמה"), ariaLabel: t("בודקים התאמה") },
        ]}
      />
      <ArchitectureProjectExplorer />
      <section className="arch-case-study" id="case-study">
        <header><span>CASE STUDY / 01</span><h2>{t("בית בין אור וצל")}</h2><p>{t("מקרה הבוחן לא רק מציג תמונה סופית — הוא מסביר את ההחלטות שהפכו מגבלות תכנון למרחב מדויק.")}</p></header>
        <div className="arch-case-canvas" aria-hidden="true"><span className="arch-plan-line line-a" /><span className="arch-plan-line line-b" /><span className="arch-plan-line line-c" /><i>COURTYARD</i><i>LIGHT AXIS</i><i>PRIVATE WING</i><strong>01</strong></div>
        <div className="arch-case-facts"><article><span>BRIEF</span><h3>{t("בית שמרגיש פתוח בלי לוותר על פרטיות.")}</h3></article><article><span>CONSTRAINT</span><h3>{t("מגרש ארוך, חזית מערבית ושכנים קרובים.")}</h3></article><article><span>MOVE</span><h3>{t("חצר פנימית שמכניסה אור ומפרידה בין האגפים.")}</h3></article><article><span>RESULT</span><h3>{t("תנועה ברורה, אור נשלט ומבט ירוק מכל אזור משותף.")}</h3></article></div>
      </section>
      <section className="arch-process" id="process">
        <div className="arch-process-heading"><span>METHOD / 04 PHASES</span><h2>{t("תהליך שמאפשר")}<br />{t("לקבל החלטות בזמן.")}</h2><p>{t("כל שלב מסתיים בתוצר ברור ובנקודת החלטה. כך הלקוח יודע מה אושר, מה פתוח ומה הצעד הבא.")}</p></div>
        <ol>
          <li><span>01</span><div><strong>{t("מחקר ופרוגרמה")}</strong><p>{t("צרכים, תקציב, מגבלות האתר ותמונת הצלחה משותפת.")}</p><small>{t("תוצר: מסמך פרוגרמה")}</small></div></li>
          <li><span>02</span><div><strong>{t("חלופות ותכנון")}</strong><p>{t("מספר כיוונים ברורים, השוואה והחלטה על העיקרון המוביל.")}</p><small>{t("תוצר: חלופה מאושרת")}</small></div></li>
          <li><span>03</span><div><strong>{t("רישוי ותיעוד")}</strong><p>{t("סט תכניות מתואם שמחבר יועצים, מפרטים ודרישות ביצוע.")}</p><small>{t("תוצר: תיק תכנון")}</small></div></li>
          <li><span>04</span><div><strong>{t("ליווי ביצוע")}</strong><p>{t("מענה להחלטות בשטח ושמירה על הכוונה התכנונית לאורך הבנייה.")}</p><small>{t("תוצר: בקרת התאמה")}</small></div></li>
        </ol>
      </section>
      <section className="arch-fit" aria-labelledby="arch-fit-heading"><div><span>IS KAV A FIT?</span><h2 id="arch-fit-heading">{t("התאמה טובה מתחילה")}<br />{t("בציפיות ברורות.")}</h2></div><div className="arch-fit-columns"><article><strong>{t("מתאים לפרויקט שצריך")}</strong><ul><li>{t("תכנון מלא ולא רק שפה חזותית")}</li><li>{t("החלטות מבוססות חלופות")}</li><li>{t("תיאום בין בעלי מקצוע")}</li><li>{t("ליווי מהרעיון ועד הביצוע")}</li></ul></article><article><strong>{t("פחות מתאים כשמחפשים")}</strong><ul><li>{t("פתרון מיידי ללא שלב מחקר")}</li><li>{t("העתקה של פרויקט קיים")}</li><li>{t("החלטות ללא מסגרת תקציב")}</li><li>{t("תכנון חלקי ללא תיאום")}</li></ul></article></div></section>
      <ArchitectureInquiryDemo />
      <PortfolioExperienceLayer projectId="architecture" />
      <section className="concept-footer-cta" id="concept-contact"><h2>{t("זהו דף קונספט. רוצים תיק עבודות שמייצר פניות?")}</h2><Link href="/#contact">{t("בואו נבנה את הדף שלכם ←")}</Link></section>
    </main>
  );
}
