"use client";
/* eslint-disable @next/next/no-img-element */

import Link from "next/link";
import { useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import { LanguageSwitcher, useLanguage } from "../i18n";
import { PortfolioExperienceLayer } from "./PortfolioExperienceLayer";

type Language = "he" | "en";
type Localized = Record<Language, string>;
type Choice = { id: string; label: Localized; detail?: Localized };

function ConceptShell({
  variant,
  brand,
  nav,
  children,
}: {
  variant: string;
  brand: string;
  nav: { href: string; label: Localized }[];
  children: ReactNode;
}) {
  const { language, direction } = useLanguage();
  const notice = language === "he" ? "דף קונספט · המחשה לתיק עבודות, לא אתר לקוח" : "Concept page · portfolio demonstration, not a client website";
  return (
    <main className={`expansion-page ${variant}-page`} dir={direction}>
      <div className="concept-progress" aria-hidden="true" />
      <aside className="concept-demo-bar expansion-demo-bar" aria-label={notice}>
        <span>{notice}</span>
        <div className="concept-demo-actions"><LanguageSwitcher /><Link href="/portfolio">{language === "he" ? "כל העבודות" : "All work"}</Link><Link href="/#contact">{language === "he" ? "רוצים דף כזה?" : "Want a page like this?"}</Link></div>
      </aside>
      <header className="expansion-nav">
        <a className="expansion-brand" href="#top" aria-label={brand}>{brand}</a>
        <nav aria-label={language === "he" ? `ניווט ${brand}` : `${brand} navigation`}>
          {nav.map((item) => <a href={item.href} key={item.href}>{item.label[language]}</a>)}
        </nav>
      </header>
      {children}
    </main>
  );
}

function ChoiceTabs({
  id,
  label,
  items,
  value,
  onChange,
}: {
  id: string;
  label: string;
  items: Choice[];
  value: string;
  onChange: (value: string) => void;
}) {
  const { language } = useLanguage();
  const selectedIndex = Math.max(0, items.findIndex((item) => item.id === value));
  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const forward = language === "he" ? "ArrowLeft" : "ArrowRight";
    const backward = language === "he" ? "ArrowRight" : "ArrowLeft";
    let next = index;
    if (event.key === forward) next = (index + 1) % items.length;
    else if (event.key === backward) next = (index - 1 + items.length) % items.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = items.length - 1;
    else return;
    event.preventDefault();
    onChange(items[next].id);
    document.getElementById(`${id}-${items[next].id}`)?.focus();
  };
  return (
    <div className="expansion-choice-tabs" role="tablist" aria-label={label}>
      {items.map((item, index) => (
        <button
          id={`${id}-${item.id}`}
          type="button"
          role="tab"
          aria-selected={selectedIndex === index}
          aria-controls={`${id}-panel`}
          tabIndex={selectedIndex === index ? 0 : -1}
          onClick={() => onChange(item.id)}
          onKeyDown={(event) => onKeyDown(event, index)}
          key={item.id}
        >
          <strong>{item.label[language]}</strong>{item.detail ? <span>{item.detail[language]}</span> : null}
        </button>
      ))}
    </div>
  );
}

function ExperienceProgress({ current, labels }: { current: number; labels: Localized[] }) {
  const { language } = useLanguage();
  const activeStep = Math.min(current, labels.length);
  const complete = current > labels.length;
  return (
    <div className={`expansion-progress-shell${complete ? " complete" : ""}`} aria-live="polite">
      <p>
        <span>{complete ? (language === "he" ? "המסלול הושלם" : "Flow complete") : (language === "he" ? `שלב ${activeStep} מתוך ${labels.length}` : `Step ${activeStep} of ${labels.length}`)}</span>
        <strong>{complete ? (language === "he" ? "הבחירה שלכם מוכנה" : "Your selection is ready") : labels[activeStep - 1][language]}</strong>
      </p>
      <ol className="expansion-demo-progress" aria-label={language === "he" ? "התקדמות בהדגמה" : "Demo progress"}>
        {labels.map((label, index) => {
          const step = index + 1;
          const state = current > step ? "complete" : current === step ? "active" : "upcoming";
          return <li className={state} aria-current={state === "active" ? "step" : undefined} key={label.en}><span>{String(step).padStart(2, "0")}</span><strong>{label[language]}</strong></li>;
        })}
      </ol>
    </div>
  );
}

function DemoConfirmation({ active, title, body, resetLabel, onReset }: { active: boolean; title: string; body: string; resetLabel: string; onReset: () => void }) {
  if (!active) return null;
  return <div className="expansion-demo-confirmation" role="status"><span>DEMO / COMPLETE</span><div><strong>{title}</strong><p>{body}</p></div><button type="button" onClick={onReset}>{resetLabel}</button></div>;
}

const wellnessGoals: Choice[] = [
  { id: "reset", label: { he: "להירגע", en: "Reset" }, detail: { he: "נשימה ותנועה רכה", en: "Breath and gentle movement" } },
  { id: "strength", label: { he: "להתחזק", en: "Build strength" }, detail: { he: "פילאטיס מדויק", en: "Focused Pilates" } },
  { id: "recover", label: { he: "לחזור לתנועה", en: "Return to movement" }, detail: { he: "קצב מותאם וליווי", en: "Supported, personal pace" } },
];

const wellnessClasses = {
  reset: { he: ["FLOW 45", "תנועה רכה ונשימה", "08:30"], en: ["FLOW 45", "Gentle movement and breath", "08:30"] },
  strength: { he: ["FORM 55", "רפורמר בקבוצה קטנה", "18:15"], en: ["FORM 55", "Small-group reformer", "18:15"] },
  recover: { he: ["RETURN 50", "שיעור אישי עם התאמות", "12:30"], en: ["RETURN 50", "Private guided session", "12:30"] },
};

const wellnessTimes: Record<string, Record<string, string>> = {
  reset: { sun: "08:30", mon: "17:30", tue: "09:15" },
  strength: { sun: "18:15", mon: "07:45", tue: "19:00" },
  recover: { sun: "12:30", mon: "16:00", tue: "11:15" },
};

function WellnessFinder() {
  const { language } = useLanguage();
  const [goal, setGoal] = useState("strength");
  const [day, setDay] = useState("sun");
  const [reserved, setReserved] = useState(false);
  const [progress, setProgress] = useState(1);
  const classInfo = wellnessClasses[goal as keyof typeof wellnessClasses][language];
  const classTime = wellnessTimes[goal][day];
  const pace = goal === "reset" ? 1 : goal === "recover" ? 2 : 3;
  const days = language === "he" ? [{ id: "sun", label: "א׳ 24" }, { id: "mon", label: "ב׳ 25" }, { id: "tue", label: "ג׳ 26" }] : [{ id: "sun", label: "Sun 24" }, { id: "mon", label: "Mon 25" }, { id: "tue", label: "Tue 26" }];
  return (
    <section className="wellness-finder" id="classes" aria-labelledby="wellness-finder-heading">
      <div className="expansion-section-heading"><span>CLASS FINDER / LIVE DEMO</span><h2 id="wellness-finder-heading">{language === "he" ? "לא מחפשים בלוח. מתחילים במה שצריך." : "Don’t search a timetable. Start with what you need."}</h2><p>{language === "he" ? "בחרו מטרה ויום. ההמלצה מתעדכנת מיד ומקצרת את הדרך לשיעור שמתאים עכשיו." : "Choose a goal and a day. The recommendation updates immediately and shortens the path to the right class."}</p></div>
      <ExperienceProgress current={progress} labels={[{ he: "בוחרים מטרה", en: "Choose a goal" }, { he: "מתאימים זמן", en: "Match a time" }, { he: "בודקים את התוצאה", en: "Try the result" }]} />
      <div className="wellness-finder-grid">
        <div>
          <span className="expansion-field-label">{language === "he" ? "מה תרצו להרגיש?" : "How do you want to feel?"}</span>
          <ChoiceTabs id="wellness-goal" label={language === "he" ? "בחירת מטרת השיעור" : "Choose a class goal"} items={wellnessGoals} value={goal} onChange={(next) => { setGoal(next); setReserved(false); setProgress((value) => Math.max(value, 2)); }} />
        </div>
        <div className="wellness-day-picker">
          <span className="expansion-field-label">{language === "he" ? "מתי נוח?" : "Which day works?"}</span>
          <div role="group" aria-label={language === "he" ? "בחירת יום" : "Choose a day"}>{days.map((item) => <button type="button" aria-pressed={day === item.id} onClick={() => { setDay(item.id); setReserved(false); setProgress((value) => Math.max(value, 3)); }} key={item.id}>{item.label}</button>)}</div>
        </div>
        <article className="wellness-match" id="wellness-goal-panel" role="tabpanel" aria-live="polite">
          <div className="wellness-pulse" aria-hidden="true"><i style={{ "--pulse": pace } as CSSProperties} /><b>{pace}</b><small>/ 3</small></div>
          <span>{language === "he" ? "ההתאמה שלכם" : "Your match"}</span><strong>{classInfo[0]}</strong><p>{classInfo[1]}</p><div className="wellness-time"><b>{classTime}</b><small>{days.find((item) => item.id === day)?.label}</small></div>
          <ul className="wellness-session-notes" aria-label={language === "he" ? "פרטי השיעור" : "Class details"}><li>{language === "he" ? "מדריכה · נועה" : "Instructor · Noa"}</li><li>{language === "he" ? "55 דקות · ₪78" : "55 min · ₪78"}</li><li>{language === "he" ? "3 מקומות נותרו" : "3 places left"}</li><li>{language === "he" ? "סטודיו SOMA · קומה 2" : "SOMA Studio · Floor 2"}</li></ul>
          <p className="wellness-why"><b>{language === "he" ? "למה זה מתאים:" : "Why it fits:"}</b> {language === "he" ? "הקצב, רמת הליווי וגודל הקבוצה תואמים למטרה שבחרתם." : "The pace, guidance and group size match the goal you selected."}</p>
          <button type="button" disabled={reserved} onClick={() => { setReserved(true); setProgress(4); }}>{reserved ? (language === "he" ? "המקום נשמר בהדגמה" : "Demo place reserved") : (language === "he" ? "שומרים מקום" : "Reserve a place")}</button>
          <small role="status">{language === "he" ? "הדגמת UX בלבד · לא נקבע שיעור ולא נאספים פרטים" : "UX demonstration only · no class is booked and no details are collected"}</small>
        </article>
      </div>
      <DemoConfirmation active={reserved} title={`${classInfo[0]} · ${days.find((item) => item.id === day)?.label} · ${classTime}`} body={language === "he" ? "הדגמה בלבד: סטודיו SOMA, 55 דקות, ₪78. בהזמנה אמיתית כאן יופיעו הוספה ליומן, שינוי ומדיניות ביטול." : "Demo only: SOMA Studio, 55 minutes, ₪78. A real booking would include calendar, change and cancellation actions here."} resetLabel={language === "he" ? "שנו את ההתאמה" : "Change the match"} onReset={() => { setReserved(false); setProgress(1); }} />
    </section>
  );
}

export function WellnessConceptPage() {
  const { language } = useLanguage();
  return (
    <ConceptShell variant="wellness" brand="SOMA / STUDIO" nav={[{ href: "#method", label: { he: "הגישה", en: "Method" } }, { href: "#classes", label: { he: "מצאו שיעור", en: "Find a class" } }, { href: "#visit", label: { he: "ביקור ראשון", en: "First visit" } }]}>
      <section className="expansion-hero wellness-hero" id="top">
        <div className="expansion-hero-copy"><p>MOVEMENT / BREATH / FORM</p><h1>{language === "he" ? <>לחזור לזוז.<em>בקצב שנכון לכם.</em></> : <>Move again.<em>At your own pace.</em></>}</h1><p>{language === "he" ? "סטודיו בוטיק לתנועה שמתחיל במה שהגוף צריך היום — ואז מתאים שיעור, קצב וקבוצה." : "A boutique movement studio that starts with what your body needs today—then matches the right class, pace and group."}</p><a href="#classes">{language === "he" ? "מצאו את השיעור שלכם" : "Find your class"}</a></div>
        <figure className="expansion-hero-media"><img src="/media/portfolio-wellness.webp" alt={language === "he" ? "חלל סטודיו שקט עם מכשירי פילאטיס" : "Calm Pilates studio interior"} /><figcaption><strong>{language === "he" ? "קבוצה קטנה" : "Small groups"}</strong><span>{language === "he" ? "עד 8 משתתפים" : "Up to 8 people"}</span></figcaption></figure>
      </section>
      <section className="wellness-method" id="method"><div><span>01</span><h2>{language === "he" ? "פחות רעש. יותר הקשבה." : "Less noise. More attention."}</h2></div><ol><li><strong>{language === "he" ? "מתחילים במטרה" : "Start with a goal"}</strong><p>{language === "he" ? "לא בשם של שיעור שלא מכירים." : "Not with an unfamiliar class name."}</p></li><li><strong>{language === "he" ? "רואים התאמה" : "See the fit"}</strong><p>{language === "he" ? "רמה, קצב וגודל קבוצה לפני שנרשמים." : "Level, pace and group size before booking."}</p></li><li><strong>{language === "he" ? "שומרים מקום" : "Reserve a place"}</strong><p>{language === "he" ? "פעולה אחת, בלי להסתבך בלוח מלא." : "One action without searching a crowded timetable."}</p></li></ol></section>
      <WellnessFinder />
      <section className="expansion-steps" id="visit"><span>FIRST VISIT / 60 MIN</span><h2>{language === "he" ? "כבר מהרגע הראשון יודעים למה לצפות." : "Know what to expect from the first moment."}</h2><div><article><b>01</b><h3>{language === "he" ? "שיחת היכרות" : "Quick introduction"}</h3><p>{language === "he" ? "מטרות, מגבלות ומה חשוב להרגיש בסוף." : "Goals, constraints and how you want to feel."}</p></article><article><b>02</b><h3>{language === "he" ? "היכרות עם הציוד" : "Meet the equipment"}</h3><p>{language === "he" ? "הסבר קצר לפני שמתחילים לזוז." : "A clear explanation before movement begins."}</p></article><article><b>03</b><h3>{language === "he" ? "המלצה להמשך" : "A plan for next time"}</h3><p>{language === "he" ? "שיעור וקצב שמתאימים לנקודת הפתיחה." : "A class and pace matched to your starting point."}</p></article></div></section>
      <PortfolioExperienceLayer projectId="wellness" />
      <ConceptFooter language={language} nextHref="/portfolio/skincare" nextTitle="VELA Skin" />
    </ConceptShell>
  );
}

const skinConcerns: Choice[] = [
  { id: "hydrate", label: { he: "יובש", en: "Dryness" }, detail: { he: "נוחות וגמישות", en: "Comfort and flexibility" } },
  { id: "balance", label: { he: "חוסר איזון", en: "Imbalance" }, detail: { he: "מרקם רגוע", en: "Calmer texture" } },
  { id: "glow", label: { he: "מראה עייף", en: "Dullness" }, detail: { he: "לחות וברק טבעי", en: "Hydration and natural glow" } },
];

const routines = {
  hydrate: { he: ["DEW / 03", "סרום לחות + קרם שכבה", "₪198"], en: ["DEW / 03", "Hydration serum + barrier cream", "₪198"] },
  balance: { he: ["EASE / 02", "ניקוי עדין + קרם מאזן", "₪174"], en: ["EASE / 02", "Gentle cleanse + balancing cream", "₪174"] },
  glow: { he: ["LIGHT / 04", "תמצית זוהר + לחות יומית", "₪216"], en: ["LIGHT / 04", "Glow essence + daily hydration", "₪216"] },
};

function RoutineBuilder() {
  const { language } = useLanguage();
  const [concern, setConcern] = useState("hydrate");
  const [time, setTime] = useState("am");
  const [added, setAdded] = useState(false);
  const [progress, setProgress] = useState(1);
  const routine = routines[concern as keyof typeof routines][language];
  const concernInfo = skinConcerns.find((item) => item.id === concern) ?? skinConcerns[0];
  const steps = concern === "balance"
    ? (language === "he" ? ["ניקוי עדין", "קרם מאזן"] : ["Gentle cleanse", "Balancing cream"])
    : concern === "glow"
      ? (language === "he" ? ["תמצית זוהר", "לחות יומית"] : ["Glow essence", "Daily hydration"])
      : (language === "he" ? ["סרום לחות", "קרם שכבה"] : ["Hydration serum", "Barrier cream"]);
  return (
    <section className="skin-builder" id="routine" aria-labelledby="skin-builder-heading">
      <div className="expansion-section-heading"><span>ROUTINE BUILDER / LIVE DEMO</span><h2 id="skin-builder-heading">{language === "he" ? "פחות מוצרים. שגרה שאפשר להבין." : "Fewer products. A routine you can understand."}</h2><p>{language === "he" ? "בחרו צורך ורגע ביום. המערכת מצמצמת את הקטלוג לשילוב אחד ברור." : "Choose a concern and time of day. The system narrows the catalogue to one clear combination."}</p></div>
      <ExperienceProgress current={progress} labels={[{ he: "בוחרים צורך", en: "Choose a need" }, { he: "מתאימים רגע", en: "Match the moment" }, { he: "בונים שגרה", en: "Build the routine" }]} />
      <div className="skin-builder-stage">
        <div className="skin-builder-controls">
          <div className="skin-builder-question">
            <span>STEP / 01</span>
            <h3>{language === "he" ? "מה העור צריך עכשיו?" : "What does your skin need now?"}</h3>
            <p>{language === "he" ? "בחרו את הצורך המרכזי. נציג שגרה קצרה שמתאימה לבחירה." : "Choose the main concern. We’ll show a short routine matched to it."}</p>
          </div>
          <ChoiceTabs id="skin-concern" label={language === "he" ? "בחירת צורך" : "Choose a skin concern"} items={skinConcerns} value={concern} onChange={(next) => { setConcern(next); setAdded(false); setProgress((value) => Math.max(value, 2)); }} />
          <div className="skin-builder-selection" role="status">
            <span>{language === "he" ? "הבחירה שלכם" : "Your choice"}</span>
            <div><strong>{concernInfo.label[language]}</strong><small>{concernInfo.detail?.[language]}</small></div>
            <button type="button" onClick={() => { setProgress((value) => Math.max(value, 2)); document.getElementById("skin-time-am")?.focus(); }}>{language === "he" ? "עברו לבחירת זמן" : "Choose a time"}</button>
          </div>
          <div className="skin-builder-time-block">
            <span className="expansion-field-label">{language === "he" ? "מתי משתמשים?" : "When will you use it?"}</span>
            <div className="skin-time" role="group" aria-label={language === "he" ? "בחירת זמן ביום" : "Choose time of day"}><button id="skin-time-am" type="button" aria-pressed={time === "am"} onClick={() => { setTime("am"); setAdded(false); setProgress((value) => Math.max(value, 3)); }}>AM / {language === "he" ? "בוקר" : "Morning"}</button><button type="button" aria-pressed={time === "pm"} onClick={() => { setTime("pm"); setAdded(false); setProgress((value) => Math.max(value, 3)); }}>PM / {language === "he" ? "ערב" : "Evening"}</button></div>
          </div>
        </div>
        <article className="skin-routine-card" id="skin-concern-panel" role="tabpanel" aria-live="polite"><div className="skin-lab-visual"><img src="/media/portfolio-skincare.webp" alt="" /><span>FORMULA / {concern.toUpperCase()}</span><div aria-hidden="true"><i /><i /><i /></div></div><div><span>{time.toUpperCase()} / 2 STEPS</span><strong>{routine[0]}</strong><p>{routine[1]}</p><p className="skin-routine-reason"><b>{language === "he" ? "למה זה מתאים:" : "Why it fits:"}</b> {language === "he" ? "שני צעדים בסיסיים בלבד, לפי הצורך והרגע שבחרתם." : "Only two essential steps, matched to the concern and moment you selected."}</p><ol className="skin-routine-steps">{steps.map((step, index) => <li key={step}><b>{String(index + 1).padStart(2, "0")}</b><span>{step}</span><small>{time === "am" ? (index === 0 ? (language === "he" ? "על עור נקי" : "On clean skin") : (language === "he" ? "לפני SPF" : "Before SPF")) : (index === 0 ? (language === "he" ? "לאחר ניקוי ערב" : "After evening cleanse") : (language === "he" ? "כשכבה אחרונה" : "As the final layer"))}</small></li>)}</ol><div className="skin-formula-tags"><span>VEGAN</span><span>FRAGRANCE FREE</span><span>30-DAY SUPPLY</span></div><b>{routine[2]}</b><p className="skin-safety-note">{language === "he" ? "יש לבצע בדיקת רגישות. ההמלצה היא הדגמת UX ואינה ייעוץ רפואי." : "Patch test first. This UX recommendation is not medical advice."}</p><button type="button" disabled={added} onClick={() => { setAdded(true); setProgress(4); }}>{added ? (language === "he" ? "השגרה מוכנה לבדיקה" : "Routine ready to review") : (language === "he" ? `בדקו 2 מוצרים · ${routine[2]}` : `Review 2 products · ${routine[2]}`)}</button><small role="status">{language === "he" ? "הדגמת UX בלבד · לא מתבצעת רכישה" : "UX demonstration only · no purchase is made"}</small></div></article>
      </div>
      <DemoConfirmation active={added} title={language === "he" ? "השגרה ברורה ומוכנה לבדיקה." : "The routine is clear and ready to review."} body={language === "he" ? "האישור מסכם את הבחירה ומבהיר שלא התבצעה רכישה." : "The confirmation summarizes the choice and makes it clear that no purchase was made."} resetLabel={language === "he" ? "בנו שגרה אחרת" : "Build another routine"} onReset={() => { setAdded(false); setProgress(1); }} />
    </section>
  );
}

export function SkincareConceptPage() {
  const { language } = useLanguage();
  return (
    <ConceptShell variant="skincare" brand="VELA / SKIN" nav={[{ href: "#principles", label: { he: "הנוסחה", en: "Formula" } }, { href: "#routine", label: { he: "בנו שגרה", en: "Build routine" } }, { href: "#proof", label: { he: "מה בפנים", en: "Inside" } }]}>
      <section className="expansion-hero skin-hero" id="top"><div className="expansion-hero-copy"><p>FEWER / BETTER / DAILY</p><h1>{language === "he" ? <>העור לא צריך עוד מדף.<em>הוא צריך שגרה ברורה.</em></> : <>Your skin doesn’t need another shelf.<em>It needs a clear routine.</em></>}</h1><p>{language === "he" ? "שתי בחירות קצרות מחליפות גלילה אינסופית ועוזרות לבחור פחות, אבל מדויק יותר." : "Two short choices replace endless scrolling and help you choose fewer, more precise products."}</p><a href="#routine">{language === "he" ? "בנו שגרה בשתי דקות" : "Build a two-minute routine"}</a></div><figure className="expansion-hero-media"><img src="/media/portfolio-skincare.webp" alt={language === "he" ? "מוצרי טיפוח ללא מיתוג על משטח אבן" : "Unbranded skincare products on stone"} /><figcaption><strong>02</strong><span>{language === "he" ? "בחירות לשגרה" : "routine choices"}</span></figcaption></figure></section>
      <section className="skin-principles" id="principles"><span>SKINCARE / EDITED</span><h2>{language === "he" ? "כל מוצר צריך להסביר למה הוא כאן." : "Every product should explain why it is here."}</h2><div><article><b>01</b><strong>{language === "he" ? "צורך לפני מוצר" : "Concern before product"}</strong><p>{language === "he" ? "מתחילים במה שמרגישים, לא בשם של רכיב." : "Start with how skin feels, not an ingredient name."}</p></article><article><b>02</b><strong>{language === "he" ? "שגרה לפני סל" : "Routine before cart"}</strong><p>{language === "he" ? "מבינים סדר ושימוש לפני שמוסיפים." : "Understand order and use before adding anything."}</p></article><article><b>03</b><strong>{language === "he" ? "פחות החלטות" : "Fewer decisions"}</strong><p>{language === "he" ? "המלצה אחת ברורה במקום עשרים כרטיסים." : "One clear recommendation instead of twenty cards."}</p></article></div></section>
      <RoutineBuilder />
      <section className="skin-proof" id="proof"><div><span>FORMULA / TRANSPARENCY</span><h2>{language === "he" ? "יודעים מה בפנים. מבינים מה עושים." : "Know what is inside. Understand what to do."}</h2></div><div><details open><summary>{language === "he" ? "איך משתמשים?" : "How do I use it?"}</summary><p>{language === "he" ? "סדר קצר וברור, כמות מומלצת ומתי לעצור אם העור מגיב." : "A short order, recommended amount and when to pause if skin reacts."}</p></details><details><summary>{language === "he" ? "למי זה מתאים?" : "Who is it for?"}</summary><p>{language === "he" ? "סימנים פשוטים להבנה לצד הסתייגויות ברורות." : "Simple fit signals alongside clear limitations."}</p></details><details><summary>{language === "he" ? "מה לא צריך לשלב?" : "What should not be combined?"}</summary><p>{language === "he" ? "מידע שימושי מופיע לפני ההוספה לשגרה, לא אחרי התשלום." : "Useful guidance appears before adding the routine, not after checkout."}</p></details></div></section>
      <PortfolioExperienceLayer projectId="skincare" />
      <ConceptFooter language={language} nextHref="/portfolio/advisory" nextTitle="NORTH Advisory" />
    </ConceptShell>
  );
}

const advisoryTopics: Choice[] = [
  { id: "agreement", label: { he: "הסכם", en: "Agreement" }, detail: { he: "לפני חתימה או שינוי", en: "Before signing or changing" } },
  { id: "conflict", label: { he: "מחלוקת", en: "Dispute" }, detail: { he: "כשצריך להבין אפשרויות", en: "Understand the options" } },
  { id: "business", label: { he: "עסק", en: "Business" }, detail: { he: "החלטה שדורשת מסגרת", en: "A decision that needs structure" } },
];

const advisorySummaries = {
  agreement: { he: "בדיקה לפני התחייבות", en: "Review before commitment" },
  conflict: { he: "מיפוי מצב ואפשרויות", en: "Map the situation and options" },
  business: { he: "מסגרת להחלטה עסקית", en: "Frame a business decision" },
};

function AdvisoryPlanner() {
  const { language } = useLanguage();
  const [topic, setTopic] = useState("agreement");
  const [urgency, setUrgency] = useState("week");
  const [channel, setChannel] = useState("call");
  const [complexity, setComplexity] = useState(2);
  const [ready, setReady] = useState(false);
  const [progress, setProgress] = useState(1);
  const urgencyLabel = urgency === "today" ? (language === "he" ? "היום" : "Today") : (language === "he" ? "השבוע" : "This week");
  const channelLabel = channel === "call" ? (language === "he" ? "שיחת טלפון" : "Phone call") : (language === "he" ? "וידאו" : "Video call");
  return (
    <section className="advisory-planner" id="fit" aria-labelledby="advisory-planner-heading">
      <div className="expansion-section-heading"><span>FIRST CALL PLANNER / LIVE DEMO</span><h2 id="advisory-planner-heading">{language === "he" ? "השיחה הראשונה מתחילה כבר עם הקשר." : "The first call starts with context."}</h2><p>{language === "he" ? "שלוש בחירות קצרות יוצרות סיכום ענייני ומסבירות מה להכין, בלי לבקש מידע רגיש." : "Three short choices create a useful summary and explain what to prepare—without asking for sensitive information."}</p></div>
      <ExperienceProgress current={progress} labels={[{ he: "בוחרים נושא", en: "Choose a topic" }, { he: "מוסיפים הקשר", en: "Add context" }, { he: "מכינים סיכום", en: "Prepare a brief" }]} />
      <div className="advisory-planner-grid">
        <div className="advisory-planner-controls"><span className="expansion-field-label">01 / {language === "he" ? "על מה תרצו לדבר?" : "What would you like to discuss?"}</span><ChoiceTabs id="advisory-topic" label={language === "he" ? "בחירת נושא" : "Choose a topic"} items={advisoryTopics} value={topic} onChange={(next) => { setTopic(next); setReady(false); setProgress((value) => Math.max(value, 2)); }} /><label className="advisory-complexity"><span>02 / {language === "he" ? "כמה חלקים יש בהחלטה?" : "How many moving parts?"}</span><input type="range" min="1" max="3" value={complexity} onChange={(event) => { setComplexity(Number(event.target.value)); setReady(false); setProgress((value) => Math.max(value, 3)); }} /><b>{complexity === 1 ? (language === "he" ? "ממוקד" : "Focused") : complexity === 2 ? (language === "he" ? "כמה גורמים" : "Several factors") : (language === "he" ? "רב־צדדי" : "Multi-party")}</b></label><span className="expansion-field-label">03 / {language === "he" ? "דחיפות וערוץ" : "Urgency and channel"}</span><div className="advisory-inline-options" role="group" aria-label={language === "he" ? "בחירת דחיפות" : "Choose urgency"}><button type="button" aria-pressed={urgency === "week"} onClick={() => { setUrgency("week"); setReady(false); setProgress((value) => Math.max(value, 3)); }}>{language === "he" ? "השבוע" : "This week"}</button><button type="button" aria-pressed={urgency === "today"} onClick={() => { setUrgency("today"); setReady(false); setProgress((value) => Math.max(value, 3)); }}>{language === "he" ? "היום" : "Today"}</button><button type="button" aria-pressed={channel === "call"} onClick={() => { setChannel("call"); setReady(false); setProgress((value) => Math.max(value, 3)); }}>{language === "he" ? "טלפון" : "Phone"}</button><button type="button" aria-pressed={channel === "video"} onClick={() => { setChannel("video"); setReady(false); setProgress((value) => Math.max(value, 3)); }}>{language === "he" ? "וידאו" : "Video"}</button></div></div>
        <article className="advisory-summary" id="advisory-topic-panel" role="tabpanel" aria-live="polite"><span>DECISION BRIEF / {String(complexity).padStart(2, "0")}</span><strong>{advisorySummaries[topic as keyof typeof advisorySummaries][language]}</strong><ol className="advisory-brief-path"><li><b>01</b><span>{language === "he" ? "להפריד עובדות מהנחות" : "Separate facts from assumptions"}</span></li><li><b>02</b><span>{language === "he" ? "לסמן מה לא חייבים להחליט עכשיו" : "Mark what does not need deciding yet"}</span></li><li><b>03</b><span>{language === "he" ? "להגדיר צעד אחד בטוח" : "Define one safe next step"}</span></li></ol><dl><div><dt>{language === "he" ? "דחיפות" : "Urgency"}</dt><dd>{urgencyLabel}</dd></div><div><dt>{language === "he" ? "ערוץ" : "Channel"}</dt><dd>{channelLabel}</dd></div><div><dt>{language === "he" ? "מה להכין" : "Prepare"}</dt><dd>{language === "he" ? "תאריכים, מסמכים רלוונטיים ושאלה מרכזית" : "Dates, relevant documents and one key question"}</dd></div></dl><button type="button" disabled={ready} onClick={() => { setReady(true); setProgress(4); }}>{ready ? (language === "he" ? "הסיכום מוכן בהדגמה" : "Demo summary ready") : (language === "he" ? "מכינים סיכום לשיחה" : "Prepare the call summary")}</button><small role="status">{language === "he" ? "הדגמת UX בלבד · לא נשלחת פנייה ולא נשמר מידע" : "UX demonstration only · nothing is sent or stored"}</small></article>
      </div>
      <DemoConfirmation active={ready} title={language === "he" ? "יש הקשר ברור לשיחה הראשונה." : "The first call now has clear context."} body={language === "he" ? "האישור מסכם את ההעדפות ומחדד שלא נשלח או נשמר מידע." : "The confirmation summarizes the preferences and confirms that nothing was sent or stored."} resetLabel={language === "he" ? "הכינו סיכום אחר" : "Prepare another brief"} onReset={() => { setReady(false); setProgress(1); }} />
    </section>
  );
}

export function AdvisoryConceptPage() {
  const { language } = useLanguage();
  return (
    <ConceptShell variant="advisory" brand="NORTH / ADVISORY" nav={[{ href: "#principles", label: { he: "הגישה", en: "Approach" } }, { href: "#fit", label: { he: "הכנה לשיחה", en: "Plan a call" } }, { href: "#process", label: { he: "התהליך", en: "Process" } }]}>
      <section className="expansion-hero advisory-hero" id="top"><div className="expansion-hero-copy"><p>CLARITY / BEFORE ACTION</p><h1>{language === "he" ? <>לפני שמחליטים,<em>מסדרים את התמונה.</em></> : <>Before deciding,<em>make the picture clear.</em></>}</h1><p>{language === "he" ? "שירות מקצועי שמתרגם מצב מורכב לשאלות נכונות, אפשרויות ברורות וצעד הבא שאפשר להבין." : "A professional service that translates complex situations into the right questions, clear options and a next step you can understand."}</p><a href="#fit">{language === "he" ? "מתחילים בסיכום קצר" : "Start with a short brief"}</a></div><figure className="expansion-hero-media"><img src="/media/portfolio-advisory.webp" alt={language === "he" ? "משרד ייעוץ מודרני עם מסמכים ומחשב" : "Modern advisory office with documents and laptop"} /><figcaption><strong>{language === "he" ? "בלי מידע רגיש" : "No sensitive details"}</strong><span>{language === "he" ? "בשלב הראשון" : "at the first step"}</span></figcaption></figure></section>
      <section className="advisory-principles" id="principles"><div><span>01 / ORIENT</span><h2>{language === "he" ? "מורכבות לא צריכה להרגיש כמו ערפל." : "Complexity should not feel like fog."}</h2></div><div><article><b>{language === "he" ? "ממפים" : "Map"}</b><p>{language === "he" ? "מה קרה, מה דחוף ומה עדיין לא ברור." : "What happened, what is urgent and what remains unclear."}</p></article><article><b>{language === "he" ? "מפרידים" : "Separate"}</b><p>{language === "he" ? "עובדות, הנחות והחלטות שלא צריך לקבל עדיין." : "Facts, assumptions and decisions that can wait."}</p></article><article><b>{language === "he" ? "מתקדמים" : "Move"}</b><p>{language === "he" ? "לצעד אחד ברור עם מסגרת וציפיות." : "To one clear next step with scope and expectations."}</p></article></div></section>
      <AdvisoryPlanner />
      <section className="expansion-steps advisory-process" id="process"><span>PROCESS / THREE MOMENTS</span><h2>{language === "he" ? "יודעים מה קורה לפני, במהלך ואחרי." : "Know what happens before, during and after."}</h2><div><article><b>01</b><h3>{language === "he" ? "לפני השיחה" : "Before the call"}</h3><p>{language === "he" ? "מקבלים רשימה קצרה של מה להכין ומה לא לשלוח." : "Receive a short list of what to prepare and what not to send."}</p></article><article><b>02</b><h3>{language === "he" ? "במהלך השיחה" : "During the call"}</h3><p>{language === "he" ? "מגדירים שאלה מרכזית וממפים אפשרויות." : "Define the central question and map the options."}</p></article><article><b>03</b><h3>{language === "he" ? "אחרי השיחה" : "After the call"}</h3><p>{language === "he" ? "מקבלים סיכום והצעת המשך לפני כל התחייבות." : "Receive a summary and next-step scope before committing."}</p></article></div></section>
      <PortfolioExperienceLayer projectId="advisory" />
      <ConceptFooter language={language} nextHref="/portfolio/dental" nextTitle="LUMA Dental" />
    </ConceptShell>
  );
}

function ConceptFooter({ language, nextHref, nextTitle }: { language: Language; nextHref: string; nextTitle: string }) {
  const trust = language === "he" ? ["בודקים רק את האתר הציבורי", "לא צריך סיסמה", "מקבלים היקף לפני שינוי"] : ["Public website review only", "No password required", "Scope before any change"];
  return <section className="expansion-footer-cta"><span>NEXT / YOUR BUSINESS</span><div className="expansion-footer-copy"><h2>{language === "he" ? "זהו דף קונספט. העסק שלכם צריך מסלול משלו." : "This is a concept page. Your business needs its own journey."}</h2><ul>{trust.map((item) => <li key={item}>{item}</li>)}</ul></div><div className="expansion-footer-actions"><Link className="primary" href="/#contact">{language === "he" ? "בואו נבנה אותו" : "Let’s build it"}</Link><Link href={nextHref}>{language === "he" ? `הקונספט הבא · ${nextTitle}` : `Next concept · ${nextTitle}`}</Link><Link href="/portfolio">{language === "he" ? "כל העבודות" : "All work"}</Link></div></section>;
}
