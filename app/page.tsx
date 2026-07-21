const whatsappUrl = "https://wa.me/972555030766";

const examples = [
  {
    number: "01",
    title: "עמוד תבנית שנשאר פתוח",
    before: "קטלוג שירותים לדוגמה, מחירים לא רלוונטיים ועמוד שמופיע בחיפוש.",
    after: "הסתרה או הפניה מאושרת למסלול הנכון, עם בדיקת קישורים מלאה.",
    result: "מסלול נקי וברור",
  },
  {
    number: "02",
    title: "ערבוב שפות באתר עברי",
    before: "תפריטים ושמות שירותים בשפות שונות לצד כפתורי פעולה בעברית.",
    after: "עד 15 תוויות מרכזיות בניסוח אחיד שהלקוח מאשר לפני הפרסום.",
    result: "חוויה עקבית ואמינה",
  },
  {
    number: "03",
    title: "פעולת קשר שנעלמת במובייל",
    before: "הלקוח גולל, מחפש טלפון או טופס, ולא בטוח מה הצעד הבא.",
    after: "פעולת ווטסאפ או יצירת קשר ברורה, מחוברת ליעד הנכון ונבדקת במובייל.",
    result: "פחות חיכוך בדרך לפנייה",
  },
];

const steps = [
  {
    number: "1",
    title: "מקבלים רשימת תיקונים",
    text: "אני בודק רק את העמודים הציבוריים ומציג מה מצאתי, בלי לבקש סיסמה ובלי לשנות דבר.",
  },
  {
    number: "2",
    title: "מאשרים מחיר וגישה",
    text: "מאשרים בכתב את הרשימה והמחיר. הגישה ניתנת כשותף ב-Wix בלבד — לעולם לא באמצעות סיסמה.",
  },
  {
    number: "3",
    title: "מקבלים לפני ואחרי",
    text: "בתוך 48 שעות מקבלים את התיקון, בדיקת מובייל ודסקטופ, תיעוד וסבב תיקונים אחד.",
  },
];

export default function Home() {
  return (
    <main>
      <a className="skip-link" href="#content">
        דילוג לתוכן
      </a>

      <header className="site-header" aria-label="כותרת האתר">
        <a className="brand" href="#top" aria-label="מיכאל — תיקוני וויקס ממוקדים">
          <span className="brand-mark">מ</span>
          <span>
            <strong>מיכאל</strong>
            <small>תיקוני וויקס ממוקדים</small>
          </span>
        </a>
        <nav aria-label="ניווט ראשי">
          <a href="#examples">דוגמאות</a>
          <a href="#process">איך זה עובד</a>
          <a href="#price">מחיר</a>
          <a className="nav-cta" href={whatsappUrl} target="_blank" rel="noreferrer">
            שיחה בווטסאפ
          </a>
        </nav>
      </header>

      <div id="content">
        <section className="hero" id="top">
          <div className="hero-copy">
            <p className="eyebrow">תיקון ממוקד · מחיר שקוף · בלי לבנות מחדש</p>
            <h1>
              עמוד אחד גורם לאתר
              <span> להיראות לא גמור?</span>
            </h1>
            <p className="hero-lead">
              אני מאתר ומתקן שאריות תבנית, ערבוב שפות ומסלולי קשר בעייתיים באתרי וויקס — בתוך 48 שעות ובמחיר קבוע מראש.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href={whatsappUrl} target="_blank" rel="noreferrer">
                שלחו לי את כתובת האתר
                <span aria-hidden="true">←</span>
              </a>
              <a className="button button-secondary" href="#examples">
                ראו דוגמאות לתיקונים
              </a>
            </div>
            <ul className="trust-list" aria-label="פרטי אמון מרכזיים">
              <li><strong>₪650</strong><span>מחיר קבוע</span></li>
              <li><strong>48</strong><span>שעות למסירה</span></li>
              <li><strong>בלי סיסמה</strong><span>גישה כשותף בלבד</span></li>
              <li><strong>חשבונית</strong><span>כנגד כל תשלום</span></li>
            </ul>
          </div>

          <div className="hero-proof" aria-label="דוגמה לבדיקת אתר">
            <div className="proof-window">
              <div className="window-bar">
                <span></span><span></span><span></span>
                <small>בדיקה ממוקדת</small>
              </div>
              <div className="proof-body">
                <div className="status-row">
                  <span className="status-dot"></span>
                  <p>נמצאו 3 נקודות שמחלישות אמון</p>
                </div>
                <div className="proof-item">
                  <span className="proof-icon">א</span>
                  <div><strong>שפה לא אחידה</strong><small>תפריט ושירותים לא מדברים באותה שפה</small></div>
                  <span className="tag">לטיפול</span>
                </div>
                <div className="proof-item">
                  <span className="proof-icon">ק</span>
                  <div><strong>קישור ישן פעיל</strong><small>עמוד תבנית עדיין נגיש מהחיפוש</small></div>
                  <span className="tag">לטיפול</span>
                </div>
                <div className="proof-item">
                  <span className="proof-icon">נ</span>
                  <div><strong>נקודת קשר חלשה</strong><small>הפעולה הבאה לא ברורה במובייל</small></div>
                  <span className="tag">לטיפול</span>
                </div>
                <div className="proof-footer">
                  <span>רשימה ברורה לפני שמתחילים</span>
                  <strong>בלי הפתעות במחיר</strong>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="signal-strip" aria-label="עקרונות השירות">
          <span>בדיקה לפני גישה</span>
          <i></i>
          <span>אישור לכל שינוי</span>
          <i></i>
          <span>תיעוד לפני ואחרי</span>
          <i></i>
          <span>עסק רשום ומדווח</span>
        </section>

        <section className="section examples" id="examples">
          <div className="section-heading">
            <p className="eyebrow">דוגמאות לסוגי העבודה</p>
            <h2>לא הבטחות גדולות. תיקונים שאפשר לראות.</h2>
            <p>הדוגמאות ממחישות את סוגי הבעיות שאני מטפל בהן. כל אתר מקבל רשימה ספציפית ואישור לפני שינוי.</p>
          </div>
          <div className="example-grid">
            {examples.map((example) => (
              <article className="example-card" key={example.number}>
                <div className="card-top">
                  <span className="example-number">{example.number}</span>
                  <span className="result-tag">{example.result}</span>
                </div>
                <h3>{example.title}</h3>
                <div className="comparison before">
                  <span>לפני</span>
                  <p>{example.before}</p>
                </div>
                <div className="comparison after">
                  <span>אחרי</span>
                  <p>{example.after}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section process" id="process">
          <div className="section-heading compact">
            <p className="eyebrow">איך זה עובד</p>
            <h2>שלושה צעדים. אחריות ברורה.</h2>
          </div>
          <div className="steps-grid">
            {steps.map((step) => (
              <article className="step" key={step.number}>
                <span>{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section price-section" id="price">
          <div className="price-copy">
            <p className="eyebrow">הצעה ראשונה לעסקים</p>
            <h2>ספרינט ניקוי וויקס</h2>
            <p>מתאים לאתר פעיל שצריך תיקון אמון ממוקד — לא פרויקט עיצוב מחדש.</p>
            <ul>
              <li>תיקון, הסתרה או הפניה של עמוד בעייתי אחד</li>
              <li>עד 15 תוויות או טקסטים גלויים</li>
              <li>פעולת קשר אחת ברורה במובייל</li>
              <li>בדיקת מובייל ודסקטופ</li>
              <li>תיעוד לפני ואחרי וסבב תיקונים אחד</li>
            </ul>
          </div>
          <aside className="price-card" aria-label="מחיר השירות">
            <span>מחיר קבוע</span>
            <strong><small>₪</small>650</strong>
            <p>חשבונית ניתנת כנגד כל תשלום</p>
            <a className="button button-primary" href={whatsappUrl} target="_blank" rel="noreferrer">
              בדיקה ראשונית ללא התחייבות
            </a>
            <small>העבודה מתחילה רק אחרי אישור הרשימה, המחיר והגישה.</small>
          </aside>
        </section>

        <section className="contact-section" id="contact">
          <div>
            <p className="eyebrow">הצעד הבא</p>
            <h2>שלחו לי קישור. אחזיר לכם רשימה ברורה.</h2>
            <p>בלי סיסמה, בלי התחייבות ובלי שיחת מכירה ארוכה.</p>
          </div>
          <div className="contact-actions">
            <a className="button button-light" href={whatsappUrl} target="_blank" rel="noreferrer">ווטסאפ: 055-503-0766</a>
            <a className="text-link" href="mailto:345287biz@gmail.com">345287biz@gmail.com</a>
          </div>
        </section>
      </div>

      <footer>
        <div className="brand footer-brand">
          <span className="brand-mark">מ</span>
          <span><strong>מיכאל</strong><small>תיקוני וויקס ממוקדים</small></span>
        </div>
        <p>עסק רשום ומדווח · חשבונית כנגד כל תשלום</p>
        <p>© 2026 מיכאל. כל הזכויות שמורות.</p>
      </footer>
    </main>
  );
}
