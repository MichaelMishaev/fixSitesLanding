import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "LUMA Dental — Portfolio Concept" };

export default function DentalConceptPage() {
  return (
    <main className="concept-page dental-page" dir="rtl">
      <aside className="concept-demo-bar" aria-label="הודעת דף קונספט">
        <span><strong>דף קונספט</strong> · המחשה לתיק עבודות, לא אתר לקוח</span>
        <div className="concept-demo-actions"><Link href="/">חזרה לתיק העבודות</Link><Link href="/#contact">רוצים דף כזה?</Link></div>
      </aside>
      <header className="dental-nav">
        <a className="dental-brand" href="#top"><i>ל</i><span>LUMA<br />DENTAL</span></a>
        <nav aria-label="ניווט מרפאה"><a href="#services">טיפולים</a><a href="#approach">הגישה שלנו</a><a className="dental-nav-cta" href="#appointment">קביעת פגישה</a></nav>
      </header>
      <section className="dental-hero" id="top">
        <div className="dental-copy">
          <p className="dental-kicker">רפואת שיניים רגועה ומדויקת</p>
          <h1>החיוך שלכם.<em>בקצב שלכם.</em></h1>
          <p>מרפאת בוטיק שמחברת אבחון מתקדם, הסבר בגובה העיניים ותכנית טיפול שקופה — כדי שתדעו בדיוק מה הצעד הבא.</p>
          <div className="dental-actions"><a href="#appointment">קובעים בדיקת התאמה ←</a><a href="#services">מכירים את הטיפולים</a></div>
        </div>
        <div className="dental-media" aria-label="סביבת מרפאה רגועה">
          <video autoPlay muted loop playsInline preload="metadata" aria-hidden="true"><source src="/media/portfolio-dental.mp4" type="video/mp4" /></video>
          <div className="dental-orbit" />
          <div className="dental-float dental-float-one"><strong>בדיקה ראשונה</strong><span>45 דקות · ללא לחץ</span></div>
          <div className="dental-float dental-float-two"><strong>תכנית שקופה</strong><span>שלבים ועלויות מראש</span></div>
        </div>
        <div className="dental-proof" id="approach">
          <div><strong>פחות אי־ודאות</strong><p>מסבירים לפני שמתחילים ומחליטים יחד.</p></div><div><strong>סריקה דיגיטלית</strong><p>אבחון נוח ומדויק.</p></div><div><strong>תכנית כתובה</strong><p>מה עושים, מתי וכמה.</p></div><div><strong>ליווי אישי</strong><p>כתובת אחת לאורך הדרך.</p></div>
        </div>
      </section>
      <section className="dental-services" id="services">
        <h2>טיפול מקצועי שמרגיש אנושי.</h2>
        <div className="dental-service-grid"><article><span>01 · PREVENT</span><h3>בדיקה ומניעה</h3><p>אבחון מקיף, ניקוי ותכנית מעקב שמקדימה בעיות במקום לרדוף אחריהן.</p></article><article><span>02 · RESTORE</span><h3>שיקום אסתטי</h3><p>פתרונות מדויקים שמכבדים את המראה הטבעי ואת בריאות הפה.</p></article><article><span>03 · ALIGN</span><h3>יישור שקוף</h3><p>תכנון דיגיטלי, אבני דרך ברורות וליווי אישי לאורך התהליך.</p></article></div>
      </section>
      <section className="concept-footer-cta" id="appointment"><h2>זהו דף קונספט. רוצים חוויה כזאת לעסק שלכם?</h2><Link href="/#contact">בואו נבנה את הדף שלכם ←</Link></section>
    </main>
  );
}
