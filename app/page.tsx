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
import { LanguageSwitcher, useLanguage } from "./i18n";
import {
  portfolioCatalog,
  type PortfolioCatalogItem,
  type PortfolioProjectId,
} from "./portfolio/portfolioCatalog";
import { ProjectIntake } from "../features/intake/ProjectIntake";

const MIN_REVEAL = 0;
const MAX_REVEAL = 100;

const whatsappNumber = "972555030766";
const makeWhatsappUrl = (message: string) => `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
const defaultWhatsappMessages = {
  he: "שלום מיכאל, יש לי אתר, מוצר או תהליך דיגיטלי שארצה לבדוק ולקבל לגביו המלצה ממוקדת.",
  en: "Hi Michael, I have a website, product, or digital workflow I’d like to review and receive a focused recommendation for.",
};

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
  const { language, t } = useLanguage();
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
    .map((item) => t(item.label));
  const preparedWhatsappUrl = makeWhatsappUrl(
    language === "he"
      ? `שלום מיכאל, השלמתי את בדיקת הבזק וסימנתי: ${selectedLabels.join("; ")}. אשמח לשלוח קישור לאבחון ראשוני ולבדוק התאמה לספרינט.`
      : `Hi Michael, I completed the 60-second site check and selected: ${selectedLabels.join("; ")}. I’d like to send you the link for an initial review and find out whether these issues fit a focused sprint.`,
  );

  return (
    <section ref={sectionRef} className="diagnostic-section" id="diagnostic" aria-labelledby="diagnostic-heading">
      <div className="diagnostic-intro">
        <div>
          <p className="eyebrow">{t("בדיקת בזק · 60 שניות")}</p>
          <h2 id="diagnostic-heading">{t("סמנו מה לא עובד.")}<br />{t("קבלו פנייה מוכנה.")}</h2>
        </div>
        <p>{t("בחרו את הסימנים שמופיעים באתר שלכם. מיד תקבלו כיוון ראשוני והודעת ווטסאפ מסודרת שאפשר לשלוח לבדיקה — בלי טופס ובלי הרשמה.")}</p>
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
            <span>{t("הבדיקה נשארת אצלכם")}</span>
            <h3>{t("מסימן קטן")}<br />{t("לבקשה ברורה.")}</h3>
            <p>{t("הווידאו נוצר ב־Higgsfield וממחיש מעבר ממסך עמוס למערכת מסודרת. הוא אינו מוצג כעבודת לקוח.")}</p>
          </div>
          <div className="diagnostic-assurances" aria-label={t("עקרונות בדיקת הבזק")}>
            <span>{t("ללא סיסמה")}</span><span>{t("ללא שליחה אוטומטית")}</span><span>{t("תוצאה מיידית")}</span>
          </div>
        </div>

        <div className="diagnostic-form">
          <fieldset>
            <legend>{t("סמנו את כל מה שמתאים")}</legend>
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
                    <span className="diagnostic-option-copy"><strong>{t(option.label)}</strong><small>{t(option.detail)}</small></span>
                    <span className="diagnostic-option-state">{selected ? t("נבחר") : t("לבחירה")}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <div className="diagnostic-result" aria-live="polite" data-testid="diagnostic-result">
            <div className="diagnostic-result-copy">
              <span>{t(result.eyebrow)}</span>
              <h3>{t(result.title)}</h3>
              <p>{t(result.text)}</p>
            </div>
            <div className="diagnostic-result-actions">
              {selectedIssues.length > 0 ? (
                <a className="button button-accent" href={preparedWhatsappUrl} target="_blank" rel="noreferrer">{t("פתחו פנייה מוכנה בווטסאפ")}</a>
              ) : (
                <span className="diagnostic-empty-action">{t("סמנו לפחות בעיה אחת כדי להכין פנייה")}</span>
              )}
              <button type="button" onClick={() => setSelectedIssues([])} disabled={selectedIssues.length === 0}>{t("ניקוי הבחירה")}</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ScopeMatcher() {
  const { language, t } = useLanguage();
  const [activeScope, setActiveScope] = useState(0);
  const scope = scopeOptions[activeScope];

  const selectScope = (index: number) => setActiveScope(index);
  const handleScopeKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null;
    const forwardKey = language === "he" ? "ArrowLeft" : "ArrowRight";
    const backKey = language === "he" ? "ArrowRight" : "ArrowLeft";
    if (event.key === forwardKey) nextIndex = (index + 1) % scopeOptions.length;
    if (event.key === backKey) nextIndex = (index - 1 + scopeOptions.length) % scopeOptions.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = scopeOptions.length - 1;
    if (nextIndex === null) return;

    event.preventDefault();
    selectScope(nextIndex);
    document.getElementById(`scope-tab-${scopeOptions[nextIndex].id}`)?.focus();
  };
  const scopeWhatsappUrl = makeWhatsappUrl(language === "he"
    ? `שלום מיכאל, אני מעוניין לבדוק התאמה לספרינט בנושא: ${scope.label}. אשמח לשלוח קישור לאבחון ראשוני.`
    : `Hi Michael, I’d like to know whether my website is a good fit for this service: ${t(scope.label)}. I can send you the link for an initial review.`);

  return (
    <div className="scope-matcher">
      <div className="scope-tabs" role="tablist" aria-label={t("בחירת סוג הספרינט")}>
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
            <span>0{index + 1}</span>{t(item.label)}
          </button>
        ))}
      </div>

      <div id="scope-panel" className="scope-panel" role="tabpanel" aria-labelledby={`scope-tab-${scope.id}`} data-testid="scope-panel">
        <div className="scope-panel-heading">
          <span>{t("מתאים בדרך כלל לספרינט")}</span>
          <h3>{t(scope.title)}</h3>
          <p>{t(scope.result)}</p>
        </div>
        <div className="scope-panel-grid">
          <div>
            <strong>{t("מה כלול")}</strong>
            <ol>{scope.included.map((item, index) => <li key={item}><span>0{index + 1}</span>{t(item)}</li>)}</ol>
          </div>
          <aside>
            <strong>{t("הגבול הברור")}</strong>
            <p>{t(scope.boundary)}</p>
          </aside>
        </div>
        <a className="button button-dark" href={scopeWhatsappUrl} target="_blank" rel="noreferrer">{t("בדקו אם זה מתאים לאתר שלכם")}</a>
      </div>
    </div>
  );
}

function ScrollFilm({ onVisibilityChange }: { onVisibilityChange?: (visible: boolean) => void }) {
  const { t } = useLanguage();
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
      aria-label={t("תהליך העבודה בתנועה")}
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
            <p className="eyebrow eyebrow-accent">{t("גללו כדי לראות את התהליך")}</p>
            <h2>{t("לא מבקשים מכם להאמין.")}<br />{t("מראים בדיוק מה השתנה.")}</h2>
          </div>
          <ol className="scroll-film-chapters" aria-label={t("שלבי העבודה")}>
            {scrollFilmChapters.map((chapter, index) => (
              <li className={activeChapter === index ? "active" : ""} aria-current={activeChapter === index ? "step" : undefined} key={chapter.number}>
                <span>{chapter.number}</span>
                <div><h3>{t(chapter.title)}</h3><p>{t(chapter.text)}</p></div>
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
  const { language, t } = useLanguage();
  const whatsappUrl = makeWhatsappUrl(defaultWhatsappMessages[language]);
  return (
    <section className="signal-section" aria-labelledby="signal-heading">
      <div className="signal-copy">
        <p className="eyebrow eyebrow-accent">{t("בדיקה ממוקדת · תמונת מצב ברורה")}</p>
        <h2 id="signal-heading">{t("שולחים קישור.")}<br />{t("מקבלים כיוון לפעולה.")}</h2>
        <p>{t("אני עובר על המסלול הציבורי, מזהה את נקודות החיכוך ומחזיר תשובה עניינית: מה כדאי לתקן עכשיו, מה יכול לחכות ומה העלות לפני שמתחילים.")}</p>
        <a className="button button-accent" href={whatsappUrl} target="_blank" rel="noreferrer">
          {t("שלחו קישור לאבחון ראשוני")} <span aria-hidden="true">{language === "he" ? "←" : "→"}</span>
        </a>
        <small>{t("אין צורך בסיסמה · הבדיקה הראשונית ללא התחייבות")}</small>
      </div>

      <div className="signal-visual" aria-hidden="true">
        <div className="signal-grid" />
        <div className="signal-orbit signal-orbit-outer"><i /><i /><i /></div>
        <div className="signal-orbit signal-orbit-inner"><i /><i /></div>
        <div className="signal-core"><span>LIVE</span><strong>SCAN</strong><small>WIX / MOBILE / CTA</small></div>
        <div className="signal-card signal-card-a"><span>01</span><strong>{t("מסלול")}</strong><i /></div>
        <div className="signal-card signal-card-b"><span>02</span><strong>{t("שפה")}</strong><i /></div>
        <div className="signal-card signal-card-c"><span>03</span><strong>{t("פנייה")}</strong><i /></div>
        <div className="signal-sweep" />
      </div>
    </section>
  );
}

type PortfolioGoalId = "leads" | "commerce" | "systems" | "automation" | "all";

type PortfolioGoal = {
  id: PortfolioGoalId;
  label: { he: string; en: string };
  resultLabel: { he: string; en: string };
  outcome: { he: string; en: string };
  projectIds: PortfolioProjectId[];
};

const portfolioGoals: PortfolioGoal[] = [
  {
    id: "leads",
    label: { he: "אתר שמביא פניות", en: "Lead-generating website" },
    resultLabel: { he: "לאתר שמביא פניות", en: "for generating enquiries" },
    outcome: { he: "להפוך עניין לפנייה ברורה ואמינה", en: "Turn interest into a clear, credible enquiry" },
    projectIds: ["hotel", "wellness", "architecture", "advisory"],
  },
  {
    id: "commerce",
    label: { he: "מכירות והזמנות", en: "Sales and bookings" },
    resultLabel: { he: "למכירות והזמנות", en: "for sales and bookings" },
    outcome: { he: "לקצר את הדרך מבחירה להזמנה", en: "Shorten the path from choice to order" },
    projectIds: ["skincare", "restaurant", "fashion", "b2b"],
  },
  {
    id: "systems",
    label: { he: "מערכת פנימית", en: "Internal system" },
    resultLabel: { he: "למערכת פנימית", en: "for an internal system" },
    outcome: { he: "להפוך עבודה מפוזרת לכלי אחד ברור", en: "Turn scattered work into one clear tool" },
    projectIds: ["saas", "education", "real-estate", "marketplace"],
  },
  {
    id: "automation",
    label: { he: "אוטומציה", en: "Automation" },
    resultLabel: { he: "לאוטומציה ותהליכים", en: "for automation and workflows" },
    outcome: { he: "לחבר שלבים ידניים לתהליך רציף", en: "Connect manual steps into one continuous workflow" },
    projectIds: ["saas", "local-service", "event", "mobile-app"],
  },
  {
    id: "all",
    label: { he: "הכל", en: "All" },
    resultLabel: { he: "להיכרות עם רוחב העבודה", en: "for exploring the range of work" },
    outcome: { he: "לראות אתרים, מסחר ומערכות באותה גלריה", en: "See websites, commerce and systems in one gallery" },
    projectIds: ["hotel", "saas", "skincare", "architecture"],
  },
];

function PortfolioConcepts({ onVisibilityChange }: { onVisibilityChange?: (visible: boolean) => void }) {
  const { language, t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const [activeGoal, setActiveGoal] = useState<PortfolioGoalId>("leads");
  const selectedGoal = portfolioGoals.find((goal) => goal.id === activeGoal) ?? portfolioGoals[0];
  const projects = selectedGoal.projectIds
    .map((id) => portfolioCatalog.find((item) => item.id === id))
    .filter((item): item is PortfolioCatalogItem => Boolean(item));
  const [recommended, ...alternatives] = projects;
  const selectByKey = (event: ReactKeyboardEvent<HTMLButtonElement>, index: number) => {
    let next = index;
    const forwardKey = language === "he" ? "ArrowLeft" : "ArrowRight";
    const backKey = language === "he" ? "ArrowRight" : "ArrowLeft";
    if (event.key === forwardKey) next = (index + 1) % portfolioGoals.length;
    else if (event.key === backKey) next = (index - 1 + portfolioGoals.length) % portfolioGoals.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = portfolioGoals.length - 1;
    else return;
    event.preventDefault();
    setActiveGoal(portfolioGoals[next].id);
    document.getElementById(`portfolio-goal-${portfolioGoals[next].id}`)?.focus();
  };
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !onVisibilityChange) return;
    const observer = new IntersectionObserver(([entry]) => onVisibilityChange(entry.isIntersecting), {
      rootMargin: "-8% 0px -8%",
      threshold: 0.08,
    });
    observer.observe(section);
    return () => observer.disconnect();
  }, [onVisibilityChange]);
  const copy = language === "he"
    ? {
        eyebrow: "פרויקטים נבחרים",
        title: "מה אתם רוצים לשפר?",
        intro: "בחרו את המטרה המרכזית שלכם והגלריה תציג את הפרויקטים הרלוונטיים ביותר.",
        goalsLabel: "בחירת מטרה להצגת פרויקטים",
        selected: "נבחר",
        matching: "הכי מתאים",
        projectCount: "פרויקטים",
        change: "שנו מטרה",
        alternatives: "פרויקטים נוספים שמתאימים למטרה",
        clientGoal: "מטרת הלקוח",
        changed: "מה השתנה",
        open: "לצפייה בפרויקט",
        all: `לא מצאתם התאמה? לכל ${portfolioCatalog.length} הפרויקטים`,
        allNote: "כל האתרים, המוצרים והמערכות במקום אחד",
      }
    : {
        eyebrow: "Selected projects",
        title: "What do you want to improve?",
        intro: "Choose your primary goal and the gallery will surface the most relevant projects.",
        goalsLabel: "Choose a goal to filter projects",
        selected: "Selected",
        matching: "Best matches",
        projectCount: "projects",
        change: "Change goal",
        alternatives: "More projects for this goal",
        clientGoal: "Client goal",
        changed: "What changed",
        open: "View project",
        all: `Still looking? Explore all ${portfolioCatalog.length} projects`,
        allNote: "Websites, products and systems in one place",
      };

  return (
    <section ref={sectionRef} className="portfolio-section" id="portfolio" aria-labelledby="portfolio-heading">
      <div className="portfolio-heading">
        <p className="eyebrow">{copy.eyebrow}</p>
        <h2 id="portfolio-heading">{copy.title}</h2>
        <p>{copy.intro}</p>
      </div>
      <div className="portfolio-goal-tabs" role="tablist" aria-label={copy.goalsLabel}>
        {portfolioGoals.map((goal, index) => (
          <button
            id={`portfolio-goal-${goal.id}`}
            type="button"
            role="tab"
            aria-selected={activeGoal === goal.id}
            aria-controls="portfolio-goal-panel"
            tabIndex={activeGoal === goal.id ? 0 : -1}
            onClick={() => setActiveGoal(goal.id)}
            onKeyDown={(event) => selectByKey(event, index)}
            key={goal.id}
          >
            <span>{goal.label[language]}</span>
            {activeGoal === goal.id && <small>{copy.selected}</small>}
          </button>
        ))}
      </div>
      <div
        className="portfolio-goal-panel"
        id="portfolio-goal-panel"
        role="tabpanel"
        aria-labelledby={`portfolio-goal-${selectedGoal.id}`}
      >
        <div className="portfolio-result-heading">
          <p>
            <strong>{copy.matching} {selectedGoal.resultLabel[language]}</strong>
            <span>{projects.length} {copy.projectCount}</span>
          </p>
          <button
            className="portfolio-finder-reset"
            type="button"
            onClick={() => document.getElementById(`portfolio-goal-${selectedGoal.id}`)?.focus()}
          >
            {copy.change}
          </button>
        </div>
        {recommended && (
          <div className="portfolio-finder-gallery">
            <nav className="portfolio-finder-alternatives" aria-label={copy.alternatives}>
              {alternatives.map((item, index) => (
                <a
                  className="portfolio-finder-alternative"
                  href={`/portfolio/${item.id}`}
                  style={{ "--project-accent": item.accent } as CSSProperties}
                  key={item.id}
                >
                  <span className="portfolio-alternative-index">{String(index + 1).padStart(2, "0")}</span>
                  <span className="portfolio-alternative-copy">
                    <strong>{item.title}</strong>
                    <small>{item.copy[language].category}</small>
                    <span>{copy.open}</span>
                  </span>
                  <img src={item.image} alt="" loading="lazy" decoding="async" aria-hidden="true" />
                </a>
              ))}
            </nav>
            <a
              className="portfolio-finder-feature"
              href={`/portfolio/${recommended.id}`}
              style={{ "--project-accent": recommended.accent } as CSSProperties}
            >
              <span className="portfolio-finder-feature-copy">
                <small>{recommended.copy[language].category}</small>
                <strong>{recommended.title}</strong>
                <span className="portfolio-finder-fact">
                  <small>{copy.clientGoal}</small>
                  <b>{selectedGoal.outcome[language]}</b>
                </span>
                <span className="portfolio-finder-fact">
                  <small>{copy.changed}</small>
                  <b>{recommended.copy[language].promise}</b>
                </span>
                <span className="portfolio-finder-open">{copy.open}</span>
              </span>
              <span className="portfolio-finder-feature-media">
                <img src={recommended.image} alt="" aria-hidden="true" />
              </span>
            </a>
          </div>
        )}
        <a className="portfolio-finder-all" href="/portfolio">
          <strong>{copy.all}</strong>
          <small>{copy.allNote}</small>
        </a>
      </div>
      <p className="portfolio-disclosure">{t("העמודים הם עבודות קונספט לתיק העבודות ואינם מוצגים כאתרי לקוחות.")}</p>
    </section>
  );
}

export default function Home() {
  const { language, direction, t } = useLanguage();
  const whatsappUrl = makeWhatsappUrl(defaultWhatsappMessages[language]);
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
  const [portfolioVisible, setPortfolioVisible] = useState(false);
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
    const forwardKey = language === "he" ? "ArrowLeft" : "ArrowRight";
    const backKey = language === "he" ? "ArrowRight" : "ArrowLeft";
    if (event.key === forwardKey) nextIndex = (index + 1) % examples.length;
    if (event.key === backKey) nextIndex = (index - 1 + examples.length) % examples.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = examples.length - 1;
    if (nextIndex === null) return;

    event.preventDefault();
    selectExample(nextIndex);
    document.getElementById(`example-tab-${examples[nextIndex].id}`)?.focus();
  };

  return (
    <main dir={direction}>
      <a className="skip-link" href="#content">{t("דילוג לתוכן")}</a>

      <header className="site-header" aria-label={t("כותרת האתר")}>
        <a className="brand" href="#top" aria-label={language === "he" ? "מיכאל — אתרים, מערכות ואוטומציות" : "Michael — websites, products, and automation"}>
          <span className="brand-mark">{language === "he" ? "מ" : "M"}</span>
          <span><strong>{t("מיכאל")}</strong><small>{language === "he" ? "אתרים · מערכות · אוטומציות" : "Websites · products · automation"}</small></span>
        </a>
        <nav aria-label={t("ניווט ראשי")}>
          <a href="/portfolio">{language === "he" ? "תיק עבודות" : "Portfolio"}</a>
          <a href="/portfolio/#project-finder">{language === "he" ? "מה אפשר לבנות" : "What we can build"}</a>
          <a href="#diagnostic">{t("בדיקת בזק")}</a>
          <a href="#process">{t("איך זה עובד")}</a>
          <a href="#price">{t("מה מקבלים")}</a>
          <LanguageSwitcher />
          <a className="nav-cta" href="#contact">{language === "he" ? "ספרו לי על הפרויקט" : "Tell me about the project"}</a>
        </nav>
      </header>

      <div id="content">
        <section className="hero" id="top">
          <img
            className="hero-media"
            src="/media/hero-studio.webp"
            alt={t("סביבת עבודה לעיצוב ותיקון אתרים עם מחשב וטלפון")}
          />
          <div className="hero-shade" />
          <div className="hero-copy">
            <p className="eyebrow eyebrow-light"><span />{language === "he" ? "פיתוח, UX ואוטומציה במקום אחד" : "Development, UX, and automation in one place"}</p>
            <h1>{language === "he" ? "אתר. מערכת." : "Website. Product."}<br /><em>{language === "he" ? "אוטומציה." : "Automation."}</em><br />{language === "he" ? "בונים את מה שצריך." : "Build what the work needs."}</h1>
            <p className="hero-lead">{language === "he" ? "אתרים, אפליקציות, דשבורדים, תהליכי AI, אינטגרציות ואוטומציות — וגם תיקונים ממוקדים למוצר קיים. מתחילים ביעד, מגדירים היקף ובונים חוויה שעובדת באמת." : "Websites, apps, dashboards, AI workflows, integrations, and automation—plus focused improvements to existing products. We start with the outcome, define the scope, and build an experience that works."}</p>
            <div className="hero-actions">
              <a className="button button-accent" href="/portfolio/#project-finder">
                {language === "he" ? "מצאו את סוג הפרויקט" : "Find your project type"} <span aria-hidden="true">{language === "he" ? "←" : "→"}</span>
              </a>
              <a className="button button-ghost" href="#diagnostic">{language === "he" ? "יש לי בעיה ממוקדת" : "I have a focused issue"}</a>
            </div>
            <p className="hero-micro">{language === "he" ? "אתר חדש · מוצר דיגיטלי · אוטומציה · שיפור מערכת קיימת" : "New website · digital product · automation · existing-system improvement"}</p>
          </div>
          <div className="hero-facts" aria-label={language === "he" ? "תחומי עבודה מרכזיים" : "Core capabilities"}>
            <div><strong>WEB</strong><span>{language === "he" ? "אתרים ודפי נחיתה" : "Sites and landing pages"}</span></div>
            <div><strong>APP</strong><span>{language === "he" ? "מערכות ודשבורדים" : "Products and dashboards"}</span></div>
            <div><strong>AI</strong><span>{language === "he" ? "אוטומציות ואינטגרציות" : "Automation and integrations"}</span></div>
            <div><strong>FIX</strong><span>{language === "he" ? "שיפור מוצר קיים" : "Existing-product improvements"}</span></div>
          </div>
          <a className="scroll-cue" href="#work" aria-label={t("מעבר להדגמה")}><span />{language === "he" ? "ראו איך חושבים ובונים" : "See how the work is shaped"}</a>
        </section>

        <section className="work-section" id="work">
          <div className="section-intro inverted">
            <p className="eyebrow eyebrow-accent">{t("המחשה אינטראקטיבית")}</p>
            <h2>{t("גררו את הקו.")}<br />{t("ראו מה תיקון ממוקד משנה.")}</h2>
            <p>{t("בחרו תקלה נפוצה והשוו בין החוויה לפני ואחרי. ההדגמות להמחשה ואינן מוצגות כעבודות של לקוחות; לפני כל עבודה תקבלו רשימת תיקונים מדויקת לאתר שלכם.")}</p>
          </div>

          <div className="showcase">
            <div className="example-tabs" role="tablist" aria-label={t("בחירת סוג תיקון")}>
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
                  <span>0{index + 1}</span>{t(item.label)}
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
                <div className="before-site" dir={direction}>
                  <div className="before-sale">
                    {example.id === "template" && t("מבצע!!! 20% הנחה עד סוף החודש — לחצו כאן")}
                    {example.id === "language" && t("NEW! עכשיו גם בעברית / English available")}
                    {example.id === "mobile" && t("צריכים אותנו? חפשו את מספר הטלפון למטה")}
                  </div>
                  <header className="before-header">
                    <strong>NUR STUDIO</strong>
                    <span>{t("HOME | שירותים | ABOUT | CONTACT")}</span>
                    <b>{t("לפרטים")}</b>
                  </header>
                  <div className="before-hero">
                    <p>WELCOME TO OUR WEBSITE</p>
                    <h3>{t("הכי טובים בעיצוב אירועים!!!!!")}</h3>
                    <span>{t("אנחנו עושים עיצוב לכל סוגי האירועים. איכות, שירות ומחירים טובים. לפרטים צרו קשר.")}</span>
                    <div className="before-actions"><b>{t("לחצו כאן")}</b><b>LEARN MORE</b></div>
                    <img src="/media/hero-studio.webp" alt="" />
                  </div>
                  <div className="before-services">
                    <span><b>{t("עיצוב אירועים")}</b>{t("הפתרון המושלם עבורכם")}</span>
                    <span><b>{t("ימי הולדת")}</b>{t("לכל גיל ולכל תקציב")}</span>
                    <span><b>{t("השירותים שלנו")}</b>{t("לחצו לפרטים נוספים")}</span>
                  </div>
                  <footer>© 2021 YOUR BUSINESS · Template by Website Builder</footer>
                  <div className="before-status"><span aria-hidden="true">!</span>{t(example.issue)}</div>
                </div>
              </div>

              <div className={`stage-page stage-after after-${example.id}`} data-testid="comparison-after" aria-hidden="true">
                <div className="after-site" dir={direction}>
                  <header className="after-header">
                    <div className="after-brand"><strong>{language === "he" ? "נוּר" : "NUR"}</strong><span>{t("עיצוב והפקת אירועים")}</span></div>
                    <nav>{t("פרויקטים · שירותים · על הסטודיו")}</nav>
                    <b>{t("בואו נתכנן")}</b>
                  </header>
                  <div className="after-hero">
                    <div className="after-copy-block">
                      <p>{t("סטודיו בוטיק לאירוח")}</p>
                      <h3>{t("אירוח יפה מתחיל")}<br />{t("בפרטים הנכונים.")}</h3>
                      <span>{t("קונספט, סטיילינג והפקה מדויקת — מהרגע הראשון ועד האור האחרון.")}</span>
                      <div className="after-actions"><b>{t("לצפייה בפרויקטים")} <i aria-hidden="true">{language === "he" ? "←" : "→"}</i></b><span>{t("איך אנחנו עובדים")}</span></div>
                    </div>
                    <figure>
                      <img src="/media/portfolio-board.webp" alt="" />
                      <figcaption><span>{t("פרויקט נבחר")}</span><strong>{t("אירוח אביב · 2026")}</strong></figcaption>
                    </figure>
                  </div>
                  <div className="after-services">
                    <span><b>01</b>{t("קונספט מותאם")}</span>
                    <span><b>02</b>{t("סטיילינג מלא")}</span>
                    <span><b>03</b>{t("ליווי ביום האירוע")}</span>
                  </div>
                  <div className="after-status"><span aria-hidden="true">✓</span>{t(example.fixed)}</div>
                </div>
              </div>

              <button className="stage-switch after-switch" type="button" onPointerDown={(event) => event.stopPropagation()} onPointerMove={(event) => event.stopPropagation()} onClick={() => showComparisonState(MAX_REVEAL)} aria-label={t("הצגת האתר שאחרי")}><strong>{t("אחרי")}</strong><span>{t("עיצוב מקצועי")}</span></button>
              <button className="stage-switch before-switch" type="button" onPointerDown={(event) => event.stopPropagation()} onPointerMove={(event) => event.stopPropagation()} onClick={() => showComparisonState(MIN_REVEAL)} aria-label={t("הצגת האתר שלפני")}><strong>{t("לפני")}</strong><span>{t("אתר לא ממוקד")}</span></button>
              <div className="drag-line" data-testid="comparison-handle" aria-hidden="true"><span>↔</span></div>
              <p id="comparison-instructions" className="comparison-instructions"><span className="desktop-instruction">{t("הזיזו את העכבר כדי להשוות")}</span><span className="touch-instruction">{t("החליקו לצדדים כדי להשוות")}</span></p>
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
                aria-label={t("השוואה בין האתר לפני ואחרי")}
                aria-describedby="comparison-instructions"
                aria-valuetext={language === "he" ? `אחרי ${Math.round(reveal)} אחוז, לפני ${Math.round(100 - reveal)} אחוז` : `After ${Math.round(reveal)} percent, before ${Math.round(100 - reveal)} percent`}
              />
            </div>

            <div className="example-copy" aria-live="polite">
              <p className="result-pill">{t(example.result)}</p>
              <h3>{t(example.title)}</h3>
              <div><span>{t("לפני")}</span><p>{t(example.before)}</p></div>
              <div className="after-copy"><span>{t("אחרי")}</span><p>{t(example.after)}</p></div>
            </div>
          </div>
        </section>

        <QuickDiagnostic onVisibilityChange={setDiagnosticVisible} />

        <ScrollFilm onVisibilityChange={setFilmVisible} />

        <section className="process-section" id="process">
          <div className="section-intro">
            <p className="eyebrow">{t("איך מתחילים")}</p>
            <h2>{t("שלושה צעדים.")}<br />{t("מתחילים בקישור, לא בשיחת מכירה.")}</h2>
          </div>
          <div className="steps">
            {steps.map(([number, title, text]) => (
              <article key={number}>
                <span>{number}</span><h3>{t(title)}</h3><p>{t(text)}</p>
              </article>
            ))}
          </div>
        </section>

        <LiveSiteScan />

        <PortfolioConcepts onVisibilityChange={setPortfolioVisible} />

        <section ref={offerRef} className="offer-section" id="price">
          <div className="offer-visual">
            <img src="/media/hero-studio.webp" alt={t("בדיקת אתר במחשב ובטלפון")} />
            <div className="offer-sticker"><strong>48</strong><span>{t("שעות")}<br />{t("למסירה")}</span></div>
          </div>
          <div className="offer-copy">
            <p className="eyebrow eyebrow-accent">{t("ספרינט ניקוי וויקס")}</p>
            <h2>{t("בחרו את הבעיה.")}<br />{t("קבלו היקף עבודה ברור.")}</h2>
            <div className="price-line">
              <strong><small>₪</small>650</strong>
              <span>{t("מחיר קבוע")}<br />{language === "he" ? "כולל חשבונית" : "Invoice included"}</span>
              <a className="price-inline-cta" href={whatsappUrl} target="_blank" rel="noreferrer">{t("בדקו התאמה לספרינט")}</a>
            </div>
            <ScopeMatcher />
            <p className="offer-note">{t("העבודה מתחילה רק אחרי אישור בכתב של הרשימה, המחיר והגישה.")}</p>
          </div>
        </section>

        <section className="faq-section" aria-labelledby="faq-heading">
          <div className="section-intro compact"><p className="eyebrow">{t("שאלות שמורידות חשש")}</p><h2 id="faq-heading">{t("לפני שנותנים גישה")}</h2></div>
          <div className="faq-list">
            <details><summary>{t("צריך למסור סיסמה?")}</summary><p>{t("לא. אם מאשרים עבודה, מוסיפים אותי כשותף בוויקס עם ההרשאות הנדרשות בלבד. הסיסמה נשארת אצלכם.")}</p></details>
            <details><summary>{t("מה קורה אם צריך יותר מתיקון אחד?")}</summary><p>{t("תקבלו רשימה והצעה נפרדת לפני שמתחילים. אין תוספות מחיר שלא אושרו בכתב.")}</p></details>
            <details><summary>{t("האתר יורד בזמן העבודה?")}</summary><p>{t("לא. עובדים בעורך ורק שינוי שאושר נפרסם. בסיום נבדקים קישורים, מובייל ומחשב.")}</p></details>
            <details><summary>{t("מקבלים חשבונית?")}</summary><p>{t("כן. העסק רשום ומדווח, וחשבונית ניתנת כנגד כל תשלום.")}</p></details>
          </div>
        </section>

        <div ref={closingRef} className="closing-region">
          <ProjectIntake language={language} />

          <footer className="site-footer">
            <a className="brand footer-brand" href="#top" aria-label={t("מיכאל — חזרה לראש העמוד")}><span className="brand-mark">{language === "he" ? "מ" : "M"}</span><span><strong>{t("מיכאל")}</strong><small>{language === "he" ? "אתרים · מערכות · אוטומציות" : "Websites · products · automation"}</small></span></a>
            <nav className="footer-nav" aria-label={t("ניווט תחתון")}><a href="/portfolio">{language === "he" ? "תיק עבודות" : "Portfolio"}</a><a href="#work">{t("הדגמה")}</a><a href="#diagnostic">{t("בדיקת בזק")}</a><a href="#process">{t("התהליך")}</a><a href="#price">{t("המחיר")}</a><a href="#top">{t("למעלה ↑")}</a></nav>
            <div className="footer-meta"><p>{t("עסק רשום ומדווח · חשבונית כנגד כל תשלום")}</p><p>{t("© 2026 מיכאל. כל הזכויות שמורות.")}</p></div>
          </footer>
        </div>
      </div>

      <a className={`mobile-cta${showSticky && !diagnosticVisible && !filmVisible && !portfolioVisible && !offerVisible && !closingVisible ? " visible" : ""}`} href="#contact">{language === "he" ? "ספרו לי על הפרויקט" : "Tell me about the project"} <span aria-hidden="true">{language === "he" ? "←" : "→"}</span></a>
    </main>
  );
}
