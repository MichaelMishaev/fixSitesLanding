"use client";
/* eslint-disable @next/next/no-img-element */

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";

const MIN_REVEAL = 0;
const MAX_REVEAL = 100;

const whatsappNumber = "972555030766";
const makeWhatsappUrl = (message: string) => `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
const whatsappUrl = makeWhatsappUrl("שלום מיכאל, אשמח לשלוח את אתר ה-Wix שלי לבדיקה ראשונית ולקבל המלצה ממוקדת.");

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

const auditOptions = [
  {
    id: "template",
    label: "נשאר עמוד שלא אמור להיות פתוח",
    detail: "עמוד תבנית, מחיר ישן או דף ניסוי",
  },
  {
    id: "language",
    label: "עברית ואנגלית מעורבבות",
    detail: "בתפריט, בכפתורים או בשמות השירותים",
  },
  {
    id: "mobile",
    label: "קשה לפנות מהטלפון",
    detail: "הפעולה נעלמת, קטנה או לא מספיק ברורה",
  },
  {
    id: "links",
    label: "קישור מוביל למקום הלא נכון",
    detail: "עמוד ישן, יעד שגוי או מסלול שנקטע",
  },
];

const diagnosticResults = [
  {
    eyebrow: "עוד לא סימנתם",
    title: "התחילו מסימן אחד.",
    text: "בחרו את מה שהכי מוכר לכם. התוצאה מתעדכנת מיד ולא שולחת שום מידע.",
  },
  {
    eyebrow: "נראה ממוקד",
    title: "כנראה שווה בדיקה קצרה.",
    text: "הבעיה שסימנתם יכולה להתאים לספרינט, אחרי שאבדוק את העמוד הציבורי ואת היעד הנכון.",
  },
  {
    eyebrow: "כדאי לבדוק יחד",
    title: "יש כאן מסלול אחד שצריך ליישר.",
    text: "שתי נקודות קשורות לעיתים לאותו מסלול. אבדוק אם אפשר לתחום אותן בלי להרחיב את העבודה.",
  },
  {
    eyebrow: "צריך לתחום מראש",
    title: "קודם רשימה. אחר כך החלטה.",
    text: "יש כמה סימנים. שלחו קישור ואחזיר מה נכנס לספרינט, מה לא, ומה כדאי לעשות קודם.",
  },
];

const scopeOptions = [
  {
    id: "page",
    label: "עמוד בעייתי",
    title: "מסירים עמוד שמחליש את המסלול",
    result: "הלקוח נשאר באתר הנכון ומגיע ליעד ברור.",
    included: [
      "הסתרה, מחיקה או הפניה של עמוד בעייתי אחד",
      "בדיקת הקישורים הציבוריים שמובילים אליו",
      "תיעוד לפני ואחרי ובדיקה במחשב ובמובייל",
    ],
    boundary: "לא כולל בנייה מחדש של מבנה האתר או טיפול בכמה עמודים נפרדים.",
  },
  {
    id: "language",
    label: "שפה לא אחידה",
    title: "מיישרים את הטקסטים שרואים בדרך לפנייה",
    result: "האתר מרגיש עקבי, גמור ואמין יותר.",
    included: [
      "עד 15 תוויות, כפתורים או טקסטים גלויים",
      "ניסוח עברי אחיד שמאושר לפני הפרסום",
      "בדיקת התוצאה במחשב ובמובייל",
    ],
    boundary: "לא כולל כתיבת תוכן חדש, תרגום עמודים מלאים או שינוי שפה לכל האתר.",
  },
  {
    id: "mobile",
    label: "פנייה במובייל",
    title: "מחזירים פעולה אחת ברורה למסך הקטן",
    result: "פחות חיכוך בין הכוונה לפנות לבין הלחיצה.",
    included: [
      "פעולת קשר אחת בולטת ונוחה ללחיצה",
      "חיבור ליעד הנכון ובדיקת ההודעה שנפתחת",
      "בדיקה במסך קטן ובמחשב לפני המסירה",
    ],
    boundary: "לא כולל עיצוב מחדש של כל גרסת המובייל או בניית טופס חדש.",
  },
];

function QuickDiagnostic({ onVisibilityChange }: { onVisibilityChange?: (visible: boolean) => void }) {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [selectedIssues, setSelectedIssues] = useState<string[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const syncPlayback = () => {
      if (visible && !reducedMotion.matches && !document.hidden) {
        void video.play().catch(() => undefined);
      } else {
        video.pause();
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      onVisibilityChange?.(visible);
      syncPlayback();
    }, { rootMargin: "140px 0px" });

    observer.observe(section);
    reducedMotion.addEventListener("change", syncPlayback);
    document.addEventListener("visibilitychange", syncPlayback);
    return () => {
      observer.disconnect();
      onVisibilityChange?.(false);
      video.pause();
      reducedMotion.removeEventListener("change", syncPlayback);
      document.removeEventListener("visibilitychange", syncPlayback);
    };
  }, [onVisibilityChange]);

  const toggleIssue = (id: string) => {
    setSelectedIssues((current) => current.includes(id)
      ? current.filter((item) => item !== id)
      : [...current, id]);
  };
  const result = diagnosticResults[Math.min(selectedIssues.length, diagnosticResults.length - 1)];
  const selectedLabels = auditOptions
    .filter((item) => selectedIssues.includes(item.id))
    .map((item) => item.label);
  const preparedWhatsappUrl = makeWhatsappUrl(
    `שלום מיכאל, השלמתי את בדיקת הבזק וסימנתי: ${selectedLabels.join("; ")}. אשמח לשלוח קישור לאבחון ראשוני ולבדוק התאמה לספרינט.`,
  );

  return (
    <section ref={sectionRef} className="diagnostic-section" id="diagnostic" aria-labelledby="diagnostic-heading">
      <div className="diagnostic-intro">
        <div>
          <p className="eyebrow">בדיקת בזק · 60 שניות</p>
          <h2 id="diagnostic-heading">סמנו מה לא עובד.<br />קבלו פנייה מוכנה.</h2>
        </div>
        <p>בחרו את הסימנים שמופיעים באתר שלכם. מיד תקבלו כיוון ראשוני והודעת ווטסאפ מסודרת שאפשר לשלוח לבדיקה — בלי טופס ובלי הרשמה.</p>
      </div>

      <div className="diagnostic-shell">
        <div className="diagnostic-visual">
          <video
            ref={videoRef}
            className="diagnostic-video"
            poster="/media/widget-audit-poster.webp"
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
            tabIndex={-1}
          >
            <source src="/media/widget-audit-loop.optimized.mp4" type="video/mp4" />
          </video>
          <div className="diagnostic-visual-shade" />
          <div className="diagnostic-visual-copy">
            <span>הבדיקה נשארת אצלכם</span>
            <h3>מסימן קטן<br />לבקשה ברורה.</h3>
            <p>הווידאו נוצר ב־Higgsfield וממחיש מעבר ממסך עמוס למערכת מסודרת. הוא אינו מוצג כעבודת לקוח.</p>
          </div>
          <div className="diagnostic-assurances" aria-label="עקרונות בדיקת הבזק">
            <span>ללא סיסמה</span><span>ללא שליחה אוטומטית</span><span>תוצאה מיידית</span>
          </div>
        </div>

        <div className="diagnostic-form">
          <fieldset>
            <legend>סמנו את כל מה שמתאים</legend>
            <div className="diagnostic-options">
              {auditOptions.map((option, index) => {
                const selected = selectedIssues.includes(option.id);
                return (
                  <label className={selected ? "selected" : ""} key={option.id}>
                    <input
                      type="checkbox"
                      checked={selected}
                      onChange={() => toggleIssue(option.id)}
                    />
                    <span className="diagnostic-option-number">0{index + 1}</span>
                    <span className="diagnostic-option-copy"><strong>{option.label}</strong><small>{option.detail}</small></span>
                    <span className="diagnostic-option-state">{selected ? "נבחר" : "לבחירה"}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <div className="diagnostic-result" aria-live="polite" data-testid="diagnostic-result">
            <div className="diagnostic-result-copy">
              <span>{result.eyebrow}</span>
              <h3>{result.title}</h3>
              <p>{result.text}</p>
            </div>
            <div className="diagnostic-result-actions">
              {selectedIssues.length > 0 ? (
                <a className="button button-accent" href={preparedWhatsappUrl} target="_blank" rel="noreferrer">פתחו פנייה מוכנה בווטסאפ</a>
              ) : (
                <span className="diagnostic-empty-action">סמנו לפחות בעיה אחת כדי להכין פנייה</span>
              )}
              <button type="button" onClick={() => setSelectedIssues([])} disabled={selectedIssues.length === 0}>ניקוי הבחירה</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ScopeMatcher() {
  const [activeScope, setActiveScope] = useState(0);
  const scope = scopeOptions[activeScope];

  const selectScope = (index: number) => setActiveScope(index);
  const handleScopeKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null;
    if (event.key === "ArrowLeft") nextIndex = (index + 1) % scopeOptions.length;
    if (event.key === "ArrowRight") nextIndex = (index - 1 + scopeOptions.length) % scopeOptions.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = scopeOptions.length - 1;
    if (nextIndex === null) return;

    event.preventDefault();
    selectScope(nextIndex);
    document.getElementById(`scope-tab-${scopeOptions[nextIndex].id}`)?.focus();
  };
  const scopeWhatsappUrl = makeWhatsappUrl(`שלום מיכאל, אני מעוניין לבדוק התאמה לספרינט בנושא: ${scope.label}. אשמח לשלוח קישור לאבחון ראשוני.`);

  return (
    <div className="scope-matcher">
      <div className="scope-tabs" role="tablist" aria-label="בחירת סוג הספרינט">
        {scopeOptions.map((item, index) => (
          <button
            id={`scope-tab-${item.id}`}
            type="button"
            role="tab"
            aria-selected={activeScope === index}
            aria-controls="scope-panel"
            tabIndex={activeScope === index ? 0 : -1}
            className={activeScope === index ? "active" : ""}
            onClick={() => selectScope(index)}
            onKeyDown={(event) => handleScopeKeyDown(event, index)}
            key={item.id}
          >
            <span>0{index + 1}</span>{item.label}
          </button>
        ))}
      </div>

      <div id="scope-panel" className="scope-panel" role="tabpanel" aria-labelledby={`scope-tab-${scope.id}`} data-testid="scope-panel">
        <div className="scope-panel-heading">
          <span>מתאים בדרך כלל לספרינט</span>
          <h3>{scope.title}</h3>
          <p>{scope.result}</p>
        </div>
        <div className="scope-panel-grid">
          <div>
            <strong>מה כלול</strong>
            <ol>{scope.included.map((item, index) => <li key={item}><span>0{index + 1}</span>{item}</li>)}</ol>
          </div>
          <aside>
            <strong>הגבול הברור</strong>
            <p>{scope.boundary}</p>
          </aside>
        </div>
        <a className="button button-dark" href={scopeWhatsappUrl} target="_blank" rel="noreferrer">בדקו אם זה מתאים לאתר שלכם</a>
      </div>
    </div>
  );
}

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

function LiveSiteScan() {
  return (
    <section className="signal-section" aria-labelledby="signal-heading">
      <div className="signal-copy">
        <p className="eyebrow eyebrow-accent">בדיקה ממוקדת · תמונת מצב ברורה</p>
        <h2 id="signal-heading">שולחים קישור.<br />מקבלים כיוון לפעולה.</h2>
        <p>אני עובר על המסלול הציבורי, מזהה את נקודות החיכוך ומחזיר תשובה עניינית: מה כדאי לתקן עכשיו, מה יכול לחכות ומה העלות לפני שמתחילים.</p>
        <a className="button button-accent" href={whatsappUrl} target="_blank" rel="noreferrer">
          שלחו קישור לאבחון ראשוני <span aria-hidden="true">←</span>
        </a>
        <small>אין צורך בסיסמה · הבדיקה הראשונית ללא התחייבות</small>
      </div>

      <div className="signal-visual" aria-hidden="true">
        <div className="signal-grid" />
        <div className="signal-orbit signal-orbit-outer"><i /><i /><i /></div>
        <div className="signal-orbit signal-orbit-inner"><i /><i /></div>
        <div className="signal-core"><span>LIVE</span><strong>SCAN</strong><small>WIX / MOBILE / CTA</small></div>
        <div className="signal-card signal-card-a"><span>01</span><strong>מסלול</strong><i /></div>
        <div className="signal-card signal-card-b"><span>02</span><strong>שפה</strong><i /></div>
        <div className="signal-card signal-card-c"><span>03</span><strong>פנייה</strong><i /></div>
        <div className="signal-sweep" />
      </div>
    </section>
  );
}

const portfolioConcepts = [
  {
    id: "dental",
    index: "01",
    title: "LUMA Dental",
    category: "מרפאת שיניים בוטיק",
    description: "חוויה רגועה ובהירה שמפחיתה חשש ומובילה לקביעת בדיקת התאמה.",
    video: "/media/portfolio-dental.mp4",
    poster: "/media/portfolio-dental-poster.webp",
    objective: "להפוך חשש לצעד ראשון רגוע",
    flow: "צורך → הסבר → בדיקה",
    built: ["בחירת מטרת פגישה", "מסלול ביקור ראשון", "תשובות לפני התחייבות"],
    accent: "#c9f1df",
    ink: "#15342d",
    surface: "#eef7f1",
  },
  {
    id: "restaurant",
    index: "02",
    title: "NURA",
    category: "מסעדת שף ים־תיכונית",
    description: "סיפור קולינרי קולנועי שמוביל מהאווירה אל שמירת שולחן.",
    video: "/media/portfolio-restaurant.mp4",
    poster: "/media/portfolio-restaurant-poster.webp",
    objective: "להפוך תיאבון להזמנה ברורה",
    flow: "אווירה → תפריט → שולחן",
    built: ["תפריט אינטראקטיבי", "קצב הערב", "מסלול הזמנה קצר"],
    accent: "#ff6b35",
    ink: "#4d1018",
    surface: "#f3ead6",
  },
  {
    id: "architecture",
    index: "03",
    title: "KAV Architecture",
    category: "סטודיו לאדריכלות",
    description: "מערכת מונוכרומטית מדויקת שהופכת פרויקטים מורכבים למסלול פנייה ברור.",
    video: "/media/portfolio-architecture.mp4",
    poster: "/media/portfolio-architecture-poster.webp",
    objective: "להפוך מורכבות להתאמה מקצועית",
    flow: "פרויקט → החלטות → פנייה",
    built: ["סייר פרויקטים", "מקרה בוחן", "בדיקת התאמה"],
    accent: "#ff4d2e",
    ink: "#101010",
    surface: "#e8e5de",
  },
];

function PortfolioConcepts() {
  const [activeConcept, setActiveConcept] = useState(0);
  const concept = portfolioConcepts[activeConcept];
  const selectByKey = (event: ReactKeyboardEvent<HTMLButtonElement>, index: number) => {
    let next = index;
    if (event.key === "ArrowLeft") next = (index + 1) % portfolioConcepts.length;
    else if (event.key === "ArrowRight") next = (index - 1 + portfolioConcepts.length) % portfolioConcepts.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = portfolioConcepts.length - 1;
    else return;
    event.preventDefault();
    setActiveConcept(next);
    document.getElementById(`portfolio-tab-${next}`)?.focus();
  };
  const theme = {
    "--portfolio-accent": concept.accent,
    "--portfolio-ink": concept.ink,
    "--portfolio-surface": concept.surface,
  } as CSSProperties;

  return (
    <section className={`portfolio-section portfolio-theme-${concept.id}`} id="portfolio" aria-labelledby="portfolio-heading" style={theme}>
      <div className="portfolio-heading">
        <div><p className="eyebrow">תיק עבודות · חוויות אינטראקטיביות</p><h2 id="portfolio-heading">לא אותה תבנית.<br />החלטה אחרת לכל עסק.</h2></div>
        <div className="portfolio-heading-note"><strong>בחרו עסק וגלו את ההיגיון שמאחורי העיצוב.</strong><p>כל קונספט משנה צבע, קצב, תוכן ופעולה מרכזית לפי השאלה שהלקוח צריך לפתור.</p></div>
      </div>
      <div className="portfolio-tabs" role="tablist" aria-label="בחירת דף קונספט">
        {portfolioConcepts.map((item, index) => (
          <button
            id={`portfolio-tab-${index}`}
            type="button"
            role="tab"
            aria-selected={activeConcept === index}
            aria-controls="portfolio-panel"
            tabIndex={activeConcept === index ? 0 : -1}
            className={activeConcept === index ? "active" : ""}
            onClick={() => setActiveConcept(index)}
            onKeyDown={(event) => selectByKey(event, index)}
            key={item.id}
          >
            <span>{item.index}</span><strong>{item.title}</strong><small>{item.category}</small><i aria-hidden="true">←</i>
          </button>
        ))}
      </div>
      <div className="portfolio-stage" id="portfolio-panel" role="tabpanel" aria-labelledby={`portfolio-tab-${activeConcept}`}>
        <a
          className="portfolio-feature"
          href={`/portfolio/${concept.id}`}
          onPointerMove={(event) => {
            const rect = event.currentTarget.getBoundingClientRect();
            event.currentTarget.style.setProperty("--pointer-x", `${event.clientX - rect.left}px`);
            event.currentTarget.style.setProperty("--pointer-y", `${event.clientY - rect.top}px`);
          }}
        >
          <img src={concept.poster} alt="" aria-hidden="true" />
          <video key={concept.video} muted loop autoPlay playsInline preload="metadata" poster={concept.poster} aria-hidden="true"><source src={concept.video} type="video/mp4" /></video>
          <span className="portfolio-feature-shade" />
          <span className="portfolio-feature-top"><span>{concept.index} / SELECTED CONCEPT</span><span>דף מלא · גלילה · תנועה</span></span>
          <span className="portfolio-feature-copy">
            <small>{concept.category}</small>
            <strong>{concept.title}</strong>
            <p>{concept.description}</p>
            <span>פתחו את החוויה המלאה <i aria-hidden="true">↗</i></span>
          </span>
        </a>
        <aside className="portfolio-brief" aria-label={`עקרונות החוויה של ${concept.title}`}>
          <div className="portfolio-brief-number"><span>{concept.index}</span><small>UX BRIEF</small></div>
          <div><span>המטרה</span><h3>{concept.objective}</h3></div>
          <div><span>מסלול ההחלטה</span><strong>{concept.flow}</strong></div>
          <div><span>מה בנוי בפנים</span><ul>{concept.built.map((item) => <li key={item}>{item}</li>)}</ul></div>
          <a href={`/portfolio/${concept.id}`}>צפו בכל העמוד ←</a>
        </aside>
      </div>
      <p className="portfolio-disclosure">העמודים הם עבודות קונספט לתיק העבודות ואינם מוצגים כאתרי לקוחות.</p>
    </section>
  );
}

export default function Home() {
  const closingRef = useRef<HTMLDivElement>(null);
  const offerRef = useRef<HTMLElement>(null);
  const comparisonRef = useRef<HTMLDivElement>(null);
  const comparisonRangeRef = useRef<HTMLInputElement>(null);
  const activePointerRef = useRef<number | null>(null);
  const pendingPointerXRef = useRef(0);
  const revealFrameRef = useRef<number | null>(null);
  const [activeExample, setActiveExample] = useState(0);
  const [reveal, setReveal] = useState(50);
  const [showSticky, setShowSticky] = useState(false);
  const [diagnosticVisible, setDiagnosticVisible] = useState(false);
  const [filmVisible, setFilmVisible] = useState(false);
  const [offerVisible, setOfferVisible] = useState(false);
  const [closingVisible, setClosingVisible] = useState(false);
  const example = examples[activeExample];

  useEffect(() => {
    const syncSticky = () => setShowSticky(window.scrollY > window.innerHeight * 0.72);
    syncSticky();
    window.addEventListener("scroll", syncSticky, { passive: true });
    return () => window.removeEventListener("scroll", syncSticky);
  }, []);

  useEffect(() => {
    const offer = offerRef.current;
    if (!offer) return;

    const observer = new IntersectionObserver(([entry]) => setOfferVisible(entry.isIntersecting), {
      rootMargin: "80px 0px",
    });
    observer.observe(offer);
    return () => observer.disconnect();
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

  useEffect(() => () => {
    if (revealFrameRef.current !== null) window.cancelAnimationFrame(revealFrameRef.current);
  }, []);

  const commitPointerPosition = () => {
    revealFrameRef.current = null;
    const stage = comparisonRef.current;
    if (!stage) return;

    const bounds = stage.getBoundingClientRect();
    if (bounds.width <= 0) return;

    const nextReveal = ((pendingPointerXRef.current - bounds.left) / bounds.width) * 100;
    setReveal(Math.min(MAX_REVEAL, Math.max(MIN_REVEAL, nextReveal)));
  };

  const queuePointerPosition = (clientX: number) => {
    pendingPointerXRef.current = clientX;
    if (revealFrameRef.current === null) {
      revealFrameRef.current = window.requestAnimationFrame(commitPointerPosition);
    }
  };

  const handleComparisonPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!event.isPrimary) return;
    activePointerRef.current = event.pointerId;
    event.currentTarget.setPointerCapture(event.pointerId);
    comparisonRangeRef.current?.focus({ preventScroll: true });
    queuePointerPosition(event.clientX);
  };

  const handleComparisonPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (
      event.isPrimary
      && (event.pointerType === "mouse" || activePointerRef.current === event.pointerId)
    ) {
      queuePointerPosition(event.clientX);
    }
  };

  const finishComparisonPointer = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (activePointerRef.current !== event.pointerId) return;
    activePointerRef.current = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const selectExample = (index: number) => {
    if (revealFrameRef.current !== null) {
      window.cancelAnimationFrame(revealFrameRef.current);
      revealFrameRef.current = null;
    }
    setActiveExample(index);
    setReveal(50);
  };

  const showComparisonState = (value: number) => {
    if (revealFrameRef.current !== null) {
      window.cancelAnimationFrame(revealFrameRef.current);
      revealFrameRef.current = null;
    }
    setReveal(value);
  };

  const handleRevealKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    let nextReveal: number | null = null;
    if (event.key === "Home") nextReveal = MIN_REVEAL;
    if (event.key === "End") nextReveal = MAX_REVEAL;
    if (event.key === "ArrowLeft") nextReveal = Math.max(MIN_REVEAL, Math.round(reveal) - 1);
    if (event.key === "ArrowRight") nextReveal = Math.min(MAX_REVEAL, Math.round(reveal) + 1);
    if (nextReveal === null) return;

    event.preventDefault();
    showComparisonState(nextReveal);
  };

  const handleTabKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null;
    if (event.key === "ArrowLeft") nextIndex = (index + 1) % examples.length;
    if (event.key === "ArrowRight") nextIndex = (index - 1 + examples.length) % examples.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = examples.length - 1;
    if (nextIndex === null) return;

    event.preventDefault();
    selectExample(nextIndex);
    document.getElementById(`example-tab-${examples[nextIndex].id}`)?.focus();
  };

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
          <a href="#diagnostic">בדיקת בזק</a>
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
            <h1>אתר ה-Wix שלכם<br /><em>יכול לעבוד מדויק יותר</em><br />כבר בתוך 48 שעות.</h1>
            <p className="hero-lead">שלחו קישור וקבלו אבחון ממוקד לשאריות תבנית, ערבוב שפות ומסלולי קשר שמפספסים פניות — עם מחיר קבוע וברור לפני שמתחילים.</p>
            <div className="hero-actions">
              <a className="button button-accent" href={whatsappUrl} target="_blank" rel="noreferrer">
                שלחו קישור לאבחון ראשוני <span aria-hidden="true">←</span>
              </a>
              <a className="button button-ghost" href="#work">ראו לפני ואחרי</a>
            </div>
            <p className="hero-micro">ללא סיסמה · ללא התחייבות · תשובה ברורה לפני כל שינוי</p>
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
            <h2>גררו את הקו.<br />ראו מה תיקון ממוקד משנה.</h2>
            <p>בחרו תקלה נפוצה והשוו בין החוויה לפני ואחרי. ההדגמות להמחשה ואינן מוצגות כעבודות של לקוחות; לפני כל עבודה תקבלו רשימת תיקונים מדויקת לאתר שלכם.</p>
          </div>

          <div className="showcase">
            <div className="example-tabs" role="tablist" aria-label="בחירת סוג תיקון">
              {examples.map((item, index) => (
                <button
                  type="button"
                  role="tab"
                  id={`example-tab-${item.id}`}
                  aria-controls="comparison-demo"
                  aria-selected={activeExample === index}
                  tabIndex={activeExample === index ? 0 : -1}
                  className={activeExample === index ? "active" : ""}
                  onClick={() => selectExample(index)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                  key={item.id}
                >
                  <span>0{index + 1}</span>{item.label}
                </button>
              ))}
            </div>

            <div
              ref={comparisonRef}
              id="comparison-demo"
              className="comparison-stage"
              data-testid="comparison-stage"
              role="tabpanel"
              aria-labelledby={`example-tab-${example.id}`}
              data-edge={reveal <= MIN_REVEAL ? "before" : reveal >= MAX_REVEAL ? "after" : undefined}
              style={{ "--reveal": `${reveal}%` } as CSSProperties}
              onPointerDown={handleComparisonPointerDown}
              onPointerMove={handleComparisonPointerMove}
              onPointerUp={finishComparisonPointer}
              onPointerCancel={finishComparisonPointer}
              onLostPointerCapture={finishComparisonPointer}
            >
              <div className={`stage-page stage-before before-${example.id}`} data-testid="comparison-before" aria-hidden="true">
                <div className="before-site" dir="rtl">
                  <div className="before-sale">
                    {example.id === "template" && "מבצע!!! 20% הנחה עד סוף החודש — לחצו כאן"}
                    {example.id === "language" && "NEW! עכשיו גם בעברית / English available"}
                    {example.id === "mobile" && "צריכים אותנו? חפשו את מספר הטלפון למטה"}
                  </div>
                  <header className="before-header">
                    <strong>NUR STUDIO</strong>
                    <span>HOME&nbsp; | &nbsp;שירותים&nbsp; | &nbsp;ABOUT&nbsp; | &nbsp;CONTACT</span>
                    <b>לפרטים</b>
                  </header>
                  <div className="before-hero">
                    <p>WELCOME TO OUR WEBSITE</p>
                    <h3>הכי טובים בעיצוב אירועים!!!!!</h3>
                    <span>אנחנו עושים עיצוב לכל סוגי האירועים. איכות, שירות ומחירים טובים. לפרטים צרו קשר.</span>
                    <div className="before-actions"><b>לחצו כאן</b><b>LEARN MORE</b></div>
                    <img src="/media/hero-studio.webp" alt="" />
                  </div>
                  <div className="before-services">
                    <span><b>עיצוב אירועים</b>הפתרון המושלם עבורכם</span>
                    <span><b>ימי הולדת</b>לכל גיל ולכל תקציב</span>
                    <span><b>השירותים שלנו</b>לחצו לפרטים נוספים</span>
                  </div>
                  <footer>© 2021 YOUR BUSINESS · Template by Website Builder</footer>
                  <div className="before-status"><span aria-hidden="true">!</span>{example.issue}</div>
                </div>
              </div>

              <div className={`stage-page stage-after after-${example.id}`} data-testid="comparison-after" aria-hidden="true">
                <div className="after-site" dir="rtl">
                  <header className="after-header">
                    <div className="after-brand"><strong>נוּר</strong><span>עיצוב והפקת אירועים</span></div>
                    <nav>פרויקטים&nbsp;&nbsp; שירותים&nbsp;&nbsp; על הסטודיו</nav>
                    <b>בואו נתכנן</b>
                  </header>
                  <div className="after-hero">
                    <div className="after-copy-block">
                      <p>סטודיו בוטיק לאירוח</p>
                      <h3>אירוח יפה מתחיל<br />בפרטים הנכונים.</h3>
                      <span>קונספט, סטיילינג והפקה מדויקת — מהרגע הראשון ועד האור האחרון.</span>
                      <div className="after-actions"><b>לצפייה בפרויקטים <i aria-hidden="true">←</i></b><span>איך אנחנו עובדים</span></div>
                    </div>
                    <figure>
                      <img src="/media/portfolio-board.webp" alt="" />
                      <figcaption><span>פרויקט נבחר</span><strong>אירוח אביב · 2026</strong></figcaption>
                    </figure>
                  </div>
                  <div className="after-services">
                    <span><b>01</b>קונספט מותאם</span>
                    <span><b>02</b>סטיילינג מלא</span>
                    <span><b>03</b>ליווי ביום האירוע</span>
                  </div>
                  <div className="after-status"><span aria-hidden="true">✓</span>{example.fixed}</div>
                </div>
              </div>

              <button className="stage-switch after-switch" type="button" onPointerDown={(event) => event.stopPropagation()} onPointerMove={(event) => event.stopPropagation()} onClick={() => showComparisonState(MAX_REVEAL)} aria-label="הצגת האתר שאחרי"><strong>אחרי</strong><span>עיצוב מקצועי</span></button>
              <button className="stage-switch before-switch" type="button" onPointerDown={(event) => event.stopPropagation()} onPointerMove={(event) => event.stopPropagation()} onClick={() => showComparisonState(MIN_REVEAL)} aria-label="הצגת האתר שלפני"><strong>לפני</strong><span>אתר לא ממוקד</span></button>
              <div className="drag-line" data-testid="comparison-handle" aria-hidden="true"><span>↔</span></div>
              <p id="comparison-instructions" className="comparison-instructions"><span className="desktop-instruction">הזיזו את העכבר כדי להשוות</span><span className="touch-instruction">החליקו לצדדים כדי להשוות</span></p>
              <input
                ref={comparisonRangeRef}
                className="reveal-range"
                data-testid="comparison-range"
                type="range"
                dir="ltr"
                min={MIN_REVEAL}
                max={MAX_REVEAL}
                step="1"
                value={Math.round(reveal)}
                onInput={(event) => setReveal(Number(event.currentTarget.value))}
                onKeyDown={handleRevealKeyDown}
                aria-label="השוואה בין האתר לפני ואחרי"
                aria-describedby="comparison-instructions"
                aria-valuetext={`אחרי ${Math.round(reveal)} אחוז, לפני ${Math.round(100 - reveal)} אחוז`}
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

        <QuickDiagnostic onVisibilityChange={setDiagnosticVisible} />

        <ScrollFilm onVisibilityChange={setFilmVisible} />

        <section className="process-section" id="process">
          <div className="section-intro">
            <p className="eyebrow">איך מתחילים</p>
            <h2>שלושה צעדים.<br />מתחילים בקישור, לא בשיחת מכירה.</h2>
          </div>
          <div className="steps">
            {steps.map(([number, title, text]) => (
              <article key={number}>
                <span>{number}</span><h3>{title}</h3><p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <LiveSiteScan />

        <PortfolioConcepts />

        <section ref={offerRef} className="offer-section" id="price">
          <div className="offer-visual">
            <img src="/media/hero-studio.webp" alt="בדיקת אתר במחשב ובטלפון" />
            <div className="offer-sticker"><strong>48</strong><span>שעות<br />למסירה</span></div>
          </div>
          <div className="offer-copy">
            <p className="eyebrow eyebrow-accent">ספרינט ניקוי וויקס</p>
            <h2>בחרו את הבעיה.<br />קבלו היקף עבודה ברור.</h2>
            <div className="price-line">
              <strong><small>₪</small>650</strong>
              <span>מחיר קבוע<br />כולל חשבונית</span>
              <a className="price-inline-cta" href={whatsappUrl} target="_blank" rel="noreferrer">בדקו התאמה לספרינט</a>
            </div>
            <ScopeMatcher />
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
              <h2 id="contact-heading">שלחו את הקישור עכשיו.<br />קבלו אבחון לפני שמתחייבים.</h2>
              <p>אבדוק את העמודים הציבוריים ואחזיר תשובה ממוקדת לגבי הצעד הנכון, היקף העבודה והמחיר.</p>
            </div>
            <div className="contact-actions">
              <a className="button button-accent" href={whatsappUrl} target="_blank" rel="noreferrer">שלחו קישור לאבחון <span className="contact-phone">055-503-0766</span></a>
              <a className="contact-email" href="mailto:345287biz@gmail.com"><span>מעדיפים מייל?</span><strong>345287biz@gmail.com</strong></a>
            </div>
            <div className="contact-assurances" aria-label="מה קורה אחרי הפנייה">
              <span>בלי סיסמה</span><span>מחיר לפני שמתחילים</span><span>תשובה עניינית וללא התחייבות</span>
            </div>
          </section>

          <footer className="site-footer">
            <a className="brand footer-brand" href="#top" aria-label="מיכאל — חזרה לראש העמוד"><span className="brand-mark">מ</span><span><strong>מיכאל</strong><small>תיקוני אתרי וויקס</small></span></a>
            <nav className="footer-nav" aria-label="ניווט תחתון"><a href="#work">הדגמה</a><a href="#diagnostic">בדיקת בזק</a><a href="#process">התהליך</a><a href="#price">המחיר</a><a href="#top">למעלה ↑</a></nav>
            <div className="footer-meta"><p>עסק רשום ומדווח · חשבונית כנגד כל תשלום</p><p>© 2026 מיכאל. כל הזכויות שמורות.</p></div>
          </footer>
        </div>
      </div>

      <a className={`mobile-cta${showSticky && !diagnosticVisible && !filmVisible && !offerVisible && !closingVisible ? " visible" : ""}`} href={whatsappUrl} target="_blank" rel="noreferrer">שלחו קישור לאבחון <span aria-hidden="true">←</span></a>
    </main>
  );
}
