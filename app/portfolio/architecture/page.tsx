import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "KAV Architecture — Portfolio Concept" };

export default function ArchitectureConceptPage() {
  return (
    <main className="concept-page architecture-page" dir="rtl">
      <aside className="concept-demo-bar" aria-label="הודעת דף קונספט"><span><strong>דף קונספט</strong> · המחשה לתיק עבודות, לא אתר לקוח</span><div className="concept-demo-actions"><Link href="/">חזרה לתיק העבודות</Link><Link href="/#contact">רוצים דף כזה?</Link></div></aside>
      <section className="arch-hero" id="top"><aside className="arch-index"><span>STUDIO KAV / TLV</span><span>2026</span></aside><div className="arch-stage"><video className="arch-film" autoPlay muted loop playsInline preload="metadata" aria-hidden="true"><source src="/media/portfolio-architecture.mp4" type="video/mp4" /></video><header className="arch-nav"><strong>KAV / אדריכלות</strong><nav aria-label="ניווט סטודיו"><a href="#projects">פרויקטים</a><a href="#method">תהליך</a><a href="#contact">יצירת קשר</a></nav></header><div className="arch-copy"><span>מרחבים פרטיים ומסחריים · תכנון מלא</span><h1>פחות רעש.<br /><i>יותר מרחב.</i></h1><p>אנחנו מתכננים בתים, חללי עבודה ומבני אירוח דרך אור, חומר ותנועה — מהרעיון הראשון ועד הפרט האחרון.</p><a className="arch-cta" href="#contact">מתאמים שיחת פרויקט <span>←</span></a></div><div className="arch-scanner" /></div></section>
      <section className="arch-projects" id="projects"><div className="arch-project-head"><h2>Selected<br />Spaces / 03</h2><p id="method">כל פרויקט מתחיל בשאלה אחרת. המערכת נשארת זהה: מחקר, חלופות, החלטה ותיעוד שמחזיק את הביצוע מדויק.</p></div><div className="arch-grid"><article className="arch-card"><span>01 / HOUSE / CAESAREA</span><h3>בית בין<br />אור וצל</h3><p>מגורים · 420 מ״ר · תכנון מלא</p></article><article className="arch-card"><span>02 / HOSPITALITY / JAFFA</span><h3>חצר<br />פנימית</h3><p>מלון בוטיק · שימור ותוספת</p></article><article className="arch-card"><span>03 / WORK / TEL AVIV</span><h3>סטודיו<br />פתוח</h3><p>חלל עבודה · 680 מ״ר</p></article></div></section>
      <section className="concept-footer-cta" id="contact"><h2>זהו דף קונספט. רוצים תיק עבודות שמייצר פניות?</h2><Link href="/#contact">בואו נבנה את הדף שלכם ←</Link></section>
    </main>
  );
}
