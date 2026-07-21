"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState, type CSSProperties } from "react";

const whatsappUrl = "https://wa.me/972555030766?text=%D7%94%D7%99%D7%99%20%D7%9E%D7%99%D7%9B%D7%90%D7%9C%2C%20%D7%90%D7%A9%D7%9E%D7%97%20%D7%9C%D7%91%D7%93%D7%99%D7%A7%D7%94%20%D7%A9%D7%9C%20%D7%90%D7%AA%D7%A8%20%D7%94%D7%95%D7%95%D7%99%D7%A7%D7%A1%20%D7%A9%D7%9C%D7%99";

const examples = [
  {
    id: "template",
    label: "עמוד תבנית",
    title: "עמוד ישן שמחליש את האתר כולו",
    before: "עמוד לדוגמה נשאר פתוח, עם תוכן ומחירים שלא שייכים לעסק.",
    after: "העמוד מוסתר או מופנה למסלול הנכון, וכל הקישורים נבדקים מחדש.",
    result: "מסלול נקי וברור",
    issue: "עמוד לא רלוונטי עדיין פעיל",
    fixed: "הפניה נבדקה ועובדת",
  },
  {
    id: "language",
    label: "שפה אחידה",
    title: "אתר עברי שמדבר בכמה שפות",
    before: "תפריטים ושירותים בשפות שונות יוצרים תחושה שהאתר לא גמור.",
    after: "עד 15 תוויות מרכזיות מקבלות ניסוח עברי אחיד שמאושר מראש.",
    result: "חוויה עקבית ואמינה",
    issue: "תפריט וטקסטים לא תואמים",
    fixed: "ניסוח עברי אחיד",
  },
  {
    id: "mobile",
    label: "פנייה במובייל",
    title: "הלקוח רוצה לפנות — ולא מוצא איך",
    before: "במסך קטן פעולת הקשר נעלמת והלקוח נשאר בלי צעד ברור.",
    after: "פעולת ווטסאפ אחת, גלויה ונוחה ללחיצה, מחוברת ליעד הנכון.",
    result: "פחות חיכוך בדרך לפנייה",
    issue: "אין פעולה ברורה במובייל",
    fixed: "ווטסאפ זמין ונבדק",
  },
];

const steps = [
  ["01", "שולחים קישור", "אני בודק רק את האתר הציבורי. לא צריך סיסמה ולא משתנה דבר."],
  ["02", "מקבלים רשימה ומחיר", "אני מסביר בדיוק מה מצאתי, מה יתוקן ומה נשאר מחוץ להצעה."],
  ["03", "מאשרים ומקבלים תיקון", "אחרי אישור בכתב וגישה כשותף, מקבלים תיעוד לפני ואחרי בתוך 48 שעות."],
];

const scrollFilmChapters = [
  {
    number: "01",
    title: "בודקים את מה שהלקוח רואה",
    text: "עוברים על העמודים הציבוריים, השפה, הקישורים וחוויית המובייל — בלי לבקש סיסמה.",
  },
  {
    number: "02",
    title: "מתקנים רק את מה שאושר",
    text: "מקבלים רשימה ברורה ומחיר קבוע מראש. שום שינוי ושום תוספת אינם מתפרסמים בלי אישור.",
  },
  {
    number: "03",
    title: "מוסרים הוכחה לפני ואחרי",
    text: "בסיום מקבלים תיעוד, בדיקה במחשב ובמובייל וסבב תיקונים אחד — כדי לדעת בדיוק מה השתנה.",
  },
];

const scrollFilmPoster = "/media/scroll-frames/frame-01.webp";
const scrollFilmVideo = "/media/studio-loop.optimized.mp4";

function ScrollFilm({ onVisibilityChange }: { onVisibilityChange?: (visible: boolean) => void }) {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [activeChapter, setActiveChapter] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let animationFrame = 0;
    let sectionVisible = false;

    const syncPlayback = () => {
      const shouldPlay = sectionVisible && !reducedMotion.matches && !document.hidden;
      if (shouldPlay) {
        void video.play().catch(() => undefined);
      } else {
        video.pause();
        if (reducedMotion.matches) video.currentTime = 0;
      }
    };

    const syncToScroll = () => {
      if (reducedMotion.matches) {
        section.style.setProperty("--film-progress", "0");
        setActiveChapter(-1);
        return;
      }

      const bounds = section.getBoundingClientRect();
      const scrollableDistance = Math.max(section.offsetHeight - window.innerHeight, 1);
      const progress = Math.min(1, Math.max(0, -bounds.top / scrollableDistance));
      const nextChapter = Math.min(scrollFilmChapters.length - 1, Math.floor(progress * scrollFilmChapters.length));

      section.style.setProperty("--film-progress", String(progress));
      setActiveChapter((current) => current === nextChapter ? current : nextChapter);
    };

    const scheduleSync = () => {
      window.cancelAnimationFrame(animationFrame);
      animationFrame = window.requestAnimationFrame(syncToScroll);
    };

    const sectionObserver = new IntersectionObserver(([entry]) => {
      sectionVisible = entry.isIntersecting;
      onVisibilityChange?.(sectionVisible);
      syncPlayback();
    }, { rootMargin: "120px 0px" });

    const handleMotionChange = () => {
      scheduleSync();
      syncPlayback();
    };

    syncToScroll();
    sectionObserver.observe(section);
    window.addEventListener("scroll", scheduleSync, { passive: true });
    window.addEventListener("resize", scheduleSync);
    document.addEventListener("visibilitychange", syncPlayback);
    reducedMotion.addEventListener("change", handleMotionChange);

    return () => {
      window.cancelAnimationFrame(animationFrame);
      sectionObserver.disconnect();
      onVisibilityChange?.(false);
      video.pause();
      window.removeEventListener("scroll", scheduleSync);
      window.removeEventListener("resize", scheduleSync);
      document.removeEventListener("visibilitychange", syncPlayback);
      reducedMotion.removeEventListener("change", handleMotionChange);
    };
  }, [onVisibilityChange]);

  const currentChapter = Math.max(activeChapter, 0) + 1;

  return (
    <section
      ref={sectionRef}
      className="scroll-film"
      id="proof-motion"
      aria-label="תהליך העבודה בתנועה"
      style={{ "--film-progress": 0 } as CSSProperties}
    >
      <div className="scroll-film-sticky">
        <video
          ref={videoRef}
          className="scroll-film-media"
          data-testid="scroll-film-media"
          poster={scrollFilmPoster}
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          tabIndex={-1}
        >
          <source src={scrollFilmVideo} type="video/mp4" />
        </video>
        <div className="scroll-film-overlay" />
        <div className="scroll-film-layout">
          <div className="scroll-film-heading">
            <p className="eyebrow eyebrow-accent">גללו כדי לראות את התהליך</p>
            <h2>לא מבקשים מכם להאמין.<br />מראים בדיוק מה השתנה.</h2>
          </div>
          <ol className="scroll-film-chapters" aria-label="שלבי העבודה">
            {scrollFilmChapters.map((chapter, index) => (
              <li className={activeChapter === index ? "active" : ""} aria-current={activeChapter === index ? "step" : undefined} key={chapter.number}>
                <span>{chapter.number}</span>
                <div><h3>{chapter.title}</h3><p>{chapter.text}</p></div>
              </li>
            ))}
          </ol>
          <div className="scroll-film-progress" aria-hidden="true">
            <span />
          </div>
          <p className="scroll-film-counter" aria-hidden="true">{String(currentChapter).padStart(2, "0")} / {String(scrollFilmChapters.length).padStart(2, "0")}</p>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const closingRef = useRef<HTMLDivElement>(null);
  const [activeExample, setActiveExample] = useState(0);
  const [reveal, setReveal] = useState(58);
  const [showSticky, setShowSticky] = useState(false);
  const [filmVisible, setFilmVisible] = useState(false);
  const [closingVisible, setClosingVisible] = useState(false);
  const example = examples[activeExample];

  useEffect(() => {
    const syncSticky = () => setShowSticky(window.scrollY > window.innerHeight * 0.72);
    syncSticky();
    window.addEventListener("scroll", syncSticky, { passive: true });
    return () => window.removeEventListener("scroll", syncSticky);
  }, []);

  useEffect(() => {
    const closing = closingRef.current;
    if (!closing) return;

    const observer = new IntersectionObserver(([entry]) => setClosingVisible(entry.isIntersecting), {
      rootMargin: "0px 0px 80px",
    });
    observer.observe(closing);
    return () => observer.disconnect();
  }, []);

  return (
    <main>
      <a className="skip-link" href="#content">דילוג לתוכן</a>

      <header className="site-header" aria-label="כותרת האתר">
        <a className="brand" href="#top" aria-label="מיכאל — תיקוני אתרי וויקס">
          <span className="brand-mark">מ</span>
          <span><strong>מיכאל</strong><small>תיקוני אתרי וויקס</small></span>
        </a>
        <nav aria-label="ניווט ראשי">
          <a href="#work">הדגמה חיה</a>
          <a href="#process">איך זה עובד</a>
          <a href="#price">מה מקבלים</a>
          <a className="nav-cta" href={whatsappUrl} target="_blank" rel="noreferrer">שלחו אתר לבדיקה</a>
        </nav>
      </header>

      <div id="content">
        <section className="hero" id="top">
          <img
            className="hero-media"
            src="/media/hero-studio.webp"
            alt="סביבת עבודה לעיצוב ותיקון אתרים עם מחשב וטלפון"
          />
          <div className="hero-shade" />
          <div className="hero-copy">
            <p className="eyebrow eyebrow-light"><span />תיקון ממוקד לאתר קיים</p>
            <h1>יש לכם אתר טוב.<br /><em>בואו נסיר ממנו</em><br />את מה שמחליש אותו.</h1>
            <p className="hero-lead">אני מאתר ומתקן שאריות תבנית, ערבוב שפות ומסלולי קשר בעייתיים באתרי וויקס — בתוך 48 שעות ובמחיר קבוע מראש.</p>
            <div className="hero-actions">
              <a className="button button-accent" href={whatsappUrl} target="_blank" rel="noreferrer">
                שלחו אתר לבדיקה <span aria-hidden="true">←</span>
              </a>
              <a className="button button-ghost" href="#work">נסו את ההדגמה</a>
            </div>
            <p className="hero-micro">בלי סיסמה · בלי התחייבות · תשובה ברורה לפני שמתחילים</p>
          </div>
          <div className="hero-facts" aria-label="פרטי השירות המרכזיים">
            <div><strong>₪650</strong><span>מחיר קבוע</span></div>
            <div><strong>48 שעות</strong><span>למסירה</span></div>
            <div><strong>חשבונית</strong><span>כנגד כל תשלום</span></div>
            <div><strong>עסק רשום</strong><span>ומדווח כחוק</span></div>
          </div>
          <a className="scroll-cue" href="#work" aria-label="מעבר להדגמה"><span />גלו מה משתנה</a>
        </section>

        <section className="work-section" id="work">
          <div className="section-intro inverted">
            <p className="eyebrow eyebrow-accent">המחשה אינטראקטיבית</p>
            <h2>גררו את הידית.<br />ראו מה תיקון קטן משנה.</h2>
            <p>הדוגמאות ממחישות סוגי תיקון נפוצים ואינן מוצגות כעבודות של לקוחות. לפני כל עבודה תקבלו רשימה ספציפית לאתר שלכם.</p>
          </div>

          <div className="showcase">
            <div className="example-tabs" role="tablist" aria-label="בחירת סוג תיקון">
              {examples.map((item, index) => (
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeExample === index}
                  className={activeExample === index ? "active" : ""}
                  onClick={() => { setActiveExample(index); setReveal(58); }}
                  key={item.id}
                >
                  <span>0{index + 1}</span>{item.label}
                </button>
              ))}
            </div>

            <div className="comparison-stage" style={{ "--reveal": `${reveal}%` } as CSSProperties}>
              <div className="stage-after">
                <img src="/media/portfolio-board.webp" alt="המחשה של אתר מסודר לאחר תיקון" />
                <div className="mock-nav"><strong>העסק שלכם</strong><span>שירותים&nbsp;&nbsp; אודות&nbsp;&nbsp; יצירת קשר</span><b>דברו איתנו</b></div>
                <div className="after-badge"><span>✓</span>{example.fixed}</div>
                <div className="stage-label after-label">אחרי</div>
              </div>
              <div className="stage-before" aria-hidden="true">
                <img src="/media/portfolio-board.webp" alt="" />
                <div className="mock-nav bad"><strong>העסק שלכם</strong><span>שירותים&nbsp;&nbsp; דוגמא&nbsp;&nbsp; צור קשר</span><b>לפרטים</b></div>
                <div className="issue-card"><span>!</span>{example.issue}</div>
                <div className="stage-label before-label">לפני</div>
              </div>
              <div className="drag-line" aria-hidden="true"><span>↔</span></div>
              <input
                className="reveal-range"
                type="range"
                min="8"
                max="92"
                value={reveal}
                onInput={(event) => setReveal(Number(event.currentTarget.value))}
                aria-label="שינוי ההצגה בין לפני ואחרי"
              />
            </div>

            <div className="example-copy" aria-live="polite">
              <p className="result-pill">{example.result}</p>
              <h3>{example.title}</h3>
              <div><span>לפני</span><p>{example.before}</p></div>
              <div className="after-copy"><span>אחרי</span><p>{example.after}</p></div>
            </div>
          </div>
        </section>

        <ScrollFilm onVisibilityChange={setFilmVisible} />

        <section className="process-section" id="process">
          <div className="section-intro">
            <p className="eyebrow">איך מתחילים</p>
            <h2>שלושה צעדים.<br />בלי שיחת מכירה ארוכה.</h2>
          </div>
          <div className="steps">
            {steps.map(([number, title, text]) => (
              <article key={number}>
                <span>{number}</span><h3>{title}</h3><p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="offer-section" id="price">
          <div className="offer-visual">
            <img src="/media/hero-studio.webp" alt="בדיקת אתר במחשב ובטלפון" />
            <div className="offer-sticker"><strong>48</strong><span>שעות<br />למסירה</span></div>
          </div>
          <div className="offer-copy">
            <p className="eyebrow eyebrow-accent">ספרינט ניקוי וויקס</p>
            <h2>הכול מוגדר.<br />גם המחיר.</h2>
            <div className="price-line"><strong><small>₪</small>650</strong><span>מחיר קבוע<br />כולל חשבונית</span></div>
            <ul>
              <li>תיקון, הסתרה או הפניה של עמוד בעייתי אחד</li>
              <li>עד 15 תוויות או טקסטים גלויים</li>
              <li>פעולת קשר אחת ברורה במובייל</li>
              <li>בדיקת מובייל ומחשב</li>
              <li>תיעוד לפני ואחרי וסבב תיקונים אחד</li>
            </ul>
            <a className="button button-dark" href={whatsappUrl} target="_blank" rel="noreferrer">שלחו אתר לבדיקה <span aria-hidden="true">←</span></a>
            <p className="offer-note">העבודה מתחילה רק אחרי אישור בכתב של הרשימה, המחיר והגישה.</p>
          </div>
        </section>

        <section className="faq-section" aria-labelledby="faq-heading">
          <div className="section-intro compact"><p className="eyebrow">שאלות שמורידות חשש</p><h2 id="faq-heading">לפני שנותנים גישה</h2></div>
          <div className="faq-list">
            <details><summary>צריך למסור סיסמה?</summary><p>לא. אם מאשרים עבודה, מוסיפים אותי כשותף בוויקס עם ההרשאות הנדרשות בלבד. הסיסמה נשארת אצלכם.</p></details>
            <details><summary>מה קורה אם צריך יותר מתיקון אחד?</summary><p>תקבלו רשימה והצעה נפרדת לפני שמתחילים. אין תוספות מחיר שלא אושרו בכתב.</p></details>
            <details><summary>האתר יורד בזמן העבודה?</summary><p>לא. עובדים בעורך ורק שינוי שאושר נפרסם. בסיום נבדקים קישורים, מובייל ומחשב.</p></details>
            <details><summary>מקבלים חשבונית?</summary><p>כן. העסק רשום ומדווח, וחשבונית ניתנת כנגד כל תשלום.</p></details>
          </div>
        </section>

        <div ref={closingRef} className="closing-region">
          <section className="contact-section" id="contact" aria-labelledby="contact-heading">
            <div className="contact-copy">
              <p className="eyebrow eyebrow-accent">הצעד הבא קטן</p>
              <h2 id="contact-heading">שלחו קישור.<br />אני אחזיר תשובה ברורה.</h2>
              <p>בדיקה ראשונית של העמודים הציבוריים, ללא התחייבות.</p>
            </div>
            <div className="contact-actions">
              <a className="button button-accent" href={whatsappUrl} target="_blank" rel="noreferrer">שלחו אתר לבדיקה <span className="contact-phone">055-503-0766</span></a>
              <a className="contact-email" href="mailto:345287biz@gmail.com"><span>מעדיפים מייל?</span><strong>345287biz@gmail.com</strong></a>
            </div>
            <div className="contact-assurances" aria-label="מה קורה אחרי הפנייה">
              <span>בלי סיסמה</span><span>מחיר לפני שמתחילים</span><span>תשובה עניינית וללא התחייבות</span>
            </div>
          </section>

          <footer className="site-footer">
            <a className="brand footer-brand" href="#top" aria-label="מיכאל — חזרה לראש העמוד"><span className="brand-mark">מ</span><span><strong>מיכאל</strong><small>תיקוני אתרי וויקס</small></span></a>
            <nav className="footer-nav" aria-label="ניווט תחתון"><a href="#work">הדגמה</a><a href="#process">התהליך</a><a href="#price">המחיר</a><a href="#top">למעלה ↑</a></nav>
            <div className="footer-meta"><p>עסק רשום ומדווח · חשבונית כנגד כל תשלום</p><p>© 2026 מיכאל. כל הזכויות שמורות.</p></div>
          </footer>
        </div>
      </div>

      <a className={`mobile-cta${showSticky && !filmVisible && !closingVisible ? " visible" : ""}`} href={whatsappUrl} target="_blank" rel="noreferrer">שלחו אתר לבדיקה <span aria-hidden="true">←</span></a>
    </main>
  );
}
