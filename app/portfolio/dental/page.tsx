import type { Metadata } from "next";
import Link from "next/link";
import { DentalPathfinder } from "../ConceptExplorers";

export const metadata: Metadata = { title: "LUMA Dental — Portfolio Concept" };

export default function DentalConceptPage() {
  return (
    <main className="concept-page dental-page" dir="rtl">
      <div className="concept-progress" aria-hidden="true" />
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
          <video autoPlay muted loop playsInline preload="metadata" poster="/media/portfolio-dental-poster.webp" aria-hidden="true"><source src="/media/portfolio-dental.mp4" type="video/mp4" /></video>
          <div className="dental-orbit" />
          <div className="dental-float dental-float-one"><strong>בדיקה ראשונה</strong><span>45 דקות · ללא לחץ</span></div>
          <div className="dental-float dental-float-two"><strong>תכנית שקופה</strong><span>שלבים ועלויות מראש</span></div>
        </div>
        <div className="dental-proof" id="approach">
          <div><strong>פחות אי־ודאות</strong><p>מסבירים לפני שמתחילים ומחליטים יחד.</p></div><div><strong>סריקה דיגיטלית</strong><p>אבחון נוח ומדויק.</p></div><div><strong>תכנית כתובה</strong><p>מה עושים, מתי וכמה.</p></div><div><strong>ליווי אישי</strong><p>כתובת אחת לאורך הדרך.</p></div>
        </div>
      </section>
      <nav className="concept-journey-nav dental-journey-nav" aria-label="קיצורי דרך בדף המרפאה">
        <span>במסלול הזה</span>
        <a href="#pathfinder" aria-label="בחירת מטרת הפגישה">מתחילים</a>
        <a href="#first-visit" aria-label="איך נראה ביקור ראשון">ביקור ראשון</a>
        <a href="#answers" aria-label="שאלות שמורידות חשש">שאלות</a>
        <a className="journey-nav-cta" href="#appointment" aria-label="מתחילים מבדיקה">קובעים בדיקה</a>
      </nav>
      <DentalPathfinder />
      <section className="dental-services" id="services">
        <h2>טיפול מקצועי שמרגיש אנושי.</h2>
        <div className="dental-service-grid"><article><span>01 · PREVENT</span><h3>בדיקה ומניעה</h3><p>אבחון מקיף, ניקוי ותכנית מעקב שמקדימה בעיות במקום לרדוף אחריהן.</p></article><article><span>02 · RESTORE</span><h3>שיקום אסתטי</h3><p>פתרונות מדויקים שמכבדים את המראה הטבעי ואת בריאות הפה.</p></article><article><span>03 · ALIGN</span><h3>יישור שקוף</h3><p>תכנון דיגיטלי, אבני דרך ברורות וליווי אישי לאורך התהליך.</p></article></div>
      </section>
      <section className="dental-first-visit" id="first-visit">
        <div className="dental-section-heading"><span>FIRST VISIT / 45 MIN</span><h2>כבר בביקור הראשון יודעים איפה עומדים.</h2><p>המסלול מציג מראש מה יקרה בכל שלב, כדי להפחית אי־ודאות ולאפשר החלטה שקולה בלי לחץ.</p></div>
        <ol className="dental-visit-steps">
          <li><span>01</span><div><strong>מתחילים בשיחה</strong><p>מה מפריע, מה חשוב לכם ומה תרצו להבין לפני שמתקדמים.</p></div></li>
          <li><span>02</span><div><strong>בודקים בעדינות</strong><p>בדיקה קלינית וסריקה דיגיטלית לפי הצורך, עם הסבר תוך כדי.</p></div></li>
          <li><span>03</span><div><strong>רואים את התמונה</strong><p>עוברים יחד על הממצאים ומפרידים בין דחוף, מומלץ ואפשרי.</p></div></li>
          <li><span>04</span><div><strong>יוצאים עם תכנית</strong><p>שלבים, חלופות ועלויות כתובות — ההחלטה נשארת בידיים שלכם.</p></div></li>
        </ol>
        <aside className="dental-visit-note"><span>מה להביא?</span><strong>צילום קודם, רשימת תרופות וכל שאלה שיושבת לכם בראש.</strong><p>אין צילום? בודקים יחד אם בכלל צריך.</p></aside>
      </section>
      <section className="dental-comfort" aria-labelledby="dental-comfort-heading">
        <div><span>CARE WITHOUT PRESSURE</span><h2 id="dental-comfort-heading">אם דחיתם טיפול, אתם לא צריכים להתנצל.</h2></div>
        <div className="dental-comfort-grid"><article><span>01</span><h3>קובעים סימן עצירה</h3><p>מסכמים מראש איך עוצרים בכל רגע, ומתקדמים רק כשנוח וברור.</p></article><article><span>02</span><h3>מסבירים לפני פעולה</h3><p>לא מפתיעים באמצע. יודעים מה עומד לקרות ומה החלופות.</p></article><article><span>03</span><h3>מחלקים לשלבים</h3><p>אפשר להבין מה חשוב עכשיו ומה יכול להמתין, בלי להעמיס החלטה אחת גדולה.</p></article></div>
      </section>
      <section className="dental-faq" id="answers">
        <div className="dental-section-heading"><span>ANSWERS BEFORE ACTION</span><h2>שאלות טבעיות.<br />תשובות ברורות.</h2></div>
        <div className="dental-faq-list">
          <details><summary>האם חייבים להתחיל טיפול כבר בבדיקה?</summary><p>לא. מטרת הבדיקה היא להבין את המצב ולקבל תכנית מסודרת. ממשיכים רק אחרי שעברתם על האפשרויות והרגשתם מוכנים.</p></details>
          <details><summary>מתי יודעים כמה הטיפול יעלה?</summary><p>אחרי האבחון מקבלים תכנית כתובה עם השלבים והעלויות הרלוונטיות, לפני שמתחייבים לטיפול.</p></details>
          <details><summary>מה עושים אם יש לי פחד מטיפולי שיניים?</summary><p>אומרים את זה כבר בשיחה הראשונה. בונים קצב מתאים, מסכמים סימן עצירה ומשאירים זמן לשאלות.</p></details>
          <details><summary>אפשר להגיע לחוות דעת נוספת?</summary><p>כן. מביאים מסמכים וצילומים קיימים, ומקבלים הסבר מסודר על הממצאים והחלופות האפשריות.</p></details>
        </div>
      </section>
      <section className="dental-appointment" id="appointment">
        <div><span>הצעד הבא</span><h2>מתחילים בבדיקה.<br />לא בהחלטה גדולה.</h2><p>באתר פעיל, מכאן עוברים ליומן תורים עם בחירת סוג פגישה, שעה ואישור מסודר.</p></div>
        <div className="dental-appointment-card"><span>בדיקה ראשונה</span><strong>45 דקות</strong><ul><li>שיחה ואבחון</li><li>תכנית כתובה</li><li>ללא התחייבות לטיפול</li></ul><a href="#concept-contact">המשיכו להדגמת הפנייה ←</a><small>דוגמת UX · אינה קביעת תור אמיתית</small></div>
      </section>
      <section className="concept-footer-cta" id="concept-contact"><h2>זהו דף קונספט. רוצים חוויה כזאת לעסק שלכם?</h2><Link href="/#contact">בואו נבנה את הדף שלכם ←</Link></section>
    </main>
  );
}
