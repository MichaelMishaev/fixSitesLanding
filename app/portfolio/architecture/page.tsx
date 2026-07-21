import type { Metadata } from "next";
import Link from "next/link";
import { ArchitectureProjectExplorer } from "../ConceptExplorers";

export const metadata: Metadata = { title: "KAV Architecture — Portfolio Concept" };

export default function ArchitectureConceptPage() {
  return (
    <main className="concept-page architecture-page" dir="rtl">
      <div className="concept-progress" aria-hidden="true" />
      <aside className="concept-demo-bar" aria-label="הודעת דף קונספט"><span><strong>דף קונספט</strong> · המחשה לתיק עבודות, לא אתר לקוח</span><div className="concept-demo-actions"><Link href="/">חזרה לתיק העבודות</Link><Link href="/#contact">רוצים דף כזה?</Link></div></aside>
      <section className="arch-hero" id="top"><aside className="arch-index"><span>STUDIO KAV / TLV</span><span>2026</span></aside><div className="arch-stage"><video className="arch-film" autoPlay muted loop playsInline preload="metadata" poster="/media/portfolio-architecture-poster.webp" aria-hidden="true"><source src="/media/portfolio-architecture.mp4" type="video/mp4" /></video><header className="arch-nav"><strong>KAV / אדריכלות</strong><nav aria-label="ניווט סטודיו"><a href="#projects">פרויקטים</a><a href="#method">תהליך</a><a href="#contact">יצירת קשר</a></nav></header><div className="arch-copy"><span>מרחבים פרטיים ומסחריים · תכנון מלא</span><h1>פחות רעש.<br /><i>יותר מרחב.</i></h1><p>אנחנו מתכננים בתים, חללי עבודה ומבני אירוח דרך אור, חומר ותנועה — מהרעיון הראשון ועד הפרט האחרון.</p><a className="arch-cta" href="#contact">מתאמים שיחת פרויקט <span>←</span></a></div><div className="arch-scanner" /></div></section>
      <nav className="concept-journey-nav arch-journey-nav" aria-label="קיצורי דרך בדף הסטודיו"><span>Explore / KAV</span><a href="#projects" aria-label="עבודות נבחרות">פרויקטים</a><a href="#case-study">מקרה בוחן</a><a href="#process" aria-label="איך עובדים">תהליך</a><a className="journey-nav-cta" href="#contact" aria-label="בודקים התאמה">התאמה</a></nav>
      <ArchitectureProjectExplorer />
      <section className="arch-case-study" id="case-study">
        <header><span>CASE STUDY / 01</span><h2>בית בין אור וצל</h2><p>מקרה הבוחן לא רק מציג תמונה סופית — הוא מסביר את ההחלטות שהפכו מגבלות תכנון למרחב מדויק.</p></header>
        <div className="arch-case-canvas" aria-hidden="true"><span className="arch-plan-line line-a" /><span className="arch-plan-line line-b" /><span className="arch-plan-line line-c" /><i>COURTYARD</i><i>LIGHT AXIS</i><i>PRIVATE WING</i><strong>01</strong></div>
        <div className="arch-case-facts"><article><span>BRIEF</span><h3>בית שמרגיש פתוח בלי לוותר על פרטיות.</h3></article><article><span>CONSTRAINT</span><h3>מגרש ארוך, חזית מערבית ושכנים קרובים.</h3></article><article><span>MOVE</span><h3>חצר פנימית שמכניסה אור ומפרידה בין האגפים.</h3></article><article><span>RESULT</span><h3>תנועה ברורה, אור נשלט ומבט ירוק מכל אזור משותף.</h3></article></div>
      </section>
      <section className="arch-process" id="process">
        <div className="arch-process-heading"><span>METHOD / 04 PHASES</span><h2>תהליך שמאפשר<br />לקבל החלטות בזמן.</h2><p>כל שלב מסתיים בתוצר ברור ובנקודת החלטה. כך הלקוח יודע מה אושר, מה פתוח ומה הצעד הבא.</p></div>
        <ol><li><span>01</span><div><strong>מחקר ופרוגרמה</strong><p>צרכים, תקציב, מגבלות האתר ותמונת הצלחה משותפת.</p><small>תוצר: מסמך פרוגרמה</small></div></li><li><span>02</span><div><strong>חלופות ותכנון</strong><p>מספר כיוונים ברורים, השוואה והחלטה על העיקרון המוביל.</p><small>תוצר: חלופה מאושרת</small></div></li><li><span>03</span><div><strong>רישוי ותיעוד</strong><p>סט תכניות מתואם שמחבר יועצים, מפרטים ודרישות ביצוע.</p><small>תוצר: תיק תכנון</small></div></li><li><span>04</span><div><strong>ליווי ביצוע</strong><p>מענה להחלטות בשטח ושמירה על הכוונה התכנונית לאורך הבנייה.</p><small>תוצר: בקרת התאמה</small></div></li></ol>
      </section>
      <section className="arch-fit" aria-labelledby="arch-fit-heading"><div><span>IS KAV A FIT?</span><h2 id="arch-fit-heading">התאמה טובה מתחילה<br />בציפיות ברורות.</h2></div><div className="arch-fit-columns"><article><strong>מתאים לפרויקט שצריך</strong><ul><li>תכנון מלא ולא רק שפה חזותית</li><li>החלטות מבוססות חלופות</li><li>תיאום בין בעלי מקצוע</li><li>ליווי מהרעיון ועד הביצוע</li></ul></article><article><strong>פחות מתאים כשמחפשים</strong><ul><li>פתרון מיידי ללא שלב מחקר</li><li>העתקה של פרויקט קיים</li><li>החלטות ללא מסגרת תקציב</li><li>תכנון חלקי ללא תיאום</li></ul></article></div></section>
      <section className="arch-contact" id="contact"><div><span>PROJECT INQUIRY / START HERE</span><h2>לפני השיחה,<br />שלוש תשובות קצרות.</h2><p>באתר פעיל, טופס ממוקד עוזר לסטודיו להבין התאמה ולחזור לפנייה עם הצעד הנכון.</p></div><ol><li><span>01</span><strong>מה מתכננים ואיפה?</strong></li><li><span>02</span><strong>מה טווח השטח והתקציב?</strong></li><li><span>03</span><strong>באיזה שלב הפרויקט נמצא?</strong></li></ol><a href="#concept-contact">המשיכו להדגמת הפנייה ←</a><small>דוגמת UX · אינה שולחת פרטים</small></section>
      <section className="concept-footer-cta" id="concept-contact"><h2>זהו דף קונספט. רוצים תיק עבודות שמייצר פניות?</h2><Link href="/#contact">בואו נבנה את הדף שלכם ←</Link></section>
    </main>
  );
}
