"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { LanguageSwitcher, useLanguage } from "../../../app/i18n";
import { PortfolioExperienceLayer } from "../../../app/portfolio/PortfolioExperienceLayer";
import { portfolioProjectById } from "../portfolio.data";
import { programmaticProjectSpecs } from "../portfolio-specs";
import type { ProgrammaticProjectSpec, WorkflowOption } from "../portfolio.types";
import styles from "./programmatic-pages.module.css";

type ProgrammaticProjectId = ProgrammaticProjectSpec["id"];
type InteractionLabels = Record<"he" | "en", { explore: string; primary: string; secondary: string; state: string }>;

const interactionLabels: Record<ProgrammaticProjectId, InteractionLabels> = {
  saas: {
    he: { explore: "פתחו את מרכז השליטה", primary: "בחרו נקודת מבט", secondary: "בחרו תהליך", state: "מצב הריצה" },
    en: { explore: "Open the control centre", primary: "Choose a lens", secondary: "Choose a workflow", state: "Run status" },
  },
  education: {
    he: { explore: "עברו למסלול הלמידה", primary: "מי נכנס?", secondary: "מה לומדים?", state: "מצב המסלול" },
    en: { explore: "Enter the learning path", primary: "Who is entering?", secondary: "What are they learning?", state: "Path status" },
  },
  event: {
    he: { explore: "בנו כרטיס", primary: "איך משתתפים?", secondary: "למי הכרטיס?", state: "מצב הכרטיס" },
    en: { explore: "Build a pass", primary: "How are you joining?", secondary: "Who is the pass for?", state: "Pass status" },
  },
  "local-service": {
    he: { explore: "אבחון בקשת שירות", primary: "מה צריך לעשות?", secondary: "מתי זה נדרש?", state: "מצב הבקשה" },
    en: { explore: "Diagnose a service request", primary: "What needs doing?", secondary: "When is it needed?", state: "Request status" },
  },
  nonprofit: {
    he: { explore: "מצאו דרך להשתתף", primary: "איך תרצו לעזור?", secondary: "איזה קצב מתאים?", state: "מצב ההתאמה" },
    en: { explore: "Find a way to contribute", primary: "How would you like to help?", secondary: "What cadence works?", state: "Match status" },
  },
  b2b: {
    he: { explore: "הרכיבו מפרט", primary: "מהו היישום?", secondary: "מהו היקף הפרויקט?", state: "מצב המפרט" },
    en: { explore: "Configure a specification", primary: "What is the application?", secondary: "What is the project volume?", state: "Specification status" },
  },
  marketplace: {
    he: { explore: "פתחו השוואה", primary: "מה מחפשים?", secondary: "מה חשוב בהחלטה?", state: "מצב ההשוואה" },
    en: { explore: "Open the comparison", primary: "What are you looking for?", secondary: "What matters most?", state: "Comparison status" },
  },
  "mobile-app": {
    he: { explore: "נסו עבודה באופליין", primary: "איזו משימה?", secondary: "מה מצב הרשת?", state: "מצב הסנכרון" },
    en: { explore: "Try the offline workflow", primary: "Which task?", secondary: "What is the network state?", state: "Sync status" },
  },
};

function ChoiceRail({
  id,
  label,
  options,
  value,
  onChange,
}: {
  id: string;
  label: string;
  options: WorkflowOption[];
  value: string;
  onChange: (value: string) => void;
}) {
  const { language } = useLanguage();
  const refs = useRef<Array<HTMLButtonElement | null>>([]);
  const selectedIndex = Math.max(0, options.findIndex((option) => option.id === value));
  const handleKey = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const forward = language === "he" ? "ArrowLeft" : "ArrowRight";
    const backward = language === "he" ? "ArrowRight" : "ArrowLeft";
    let next = index;
    if (event.key === forward) next = (index + 1) % options.length;
    else if (event.key === backward) next = (index - 1 + options.length) % options.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = options.length - 1;
    else return;
    event.preventDefault();
    onChange(options[next].id);
    refs.current[next]?.focus();
  };

  return (
    <div className={styles.choiceRail} role="radiogroup" aria-label={label}>
      {options.map((option, index) => (
        <button
          ref={(node) => { refs.current[index] = node; }}
          id={`${id}-${option.id}`}
          type="button"
          role="radio"
          aria-checked={selectedIndex === index}
          tabIndex={selectedIndex === index ? 0 : -1}
          onClick={() => onChange(option.id)}
          onKeyDown={(event) => handleKey(event, index)}
          key={option.id}
        >
          <i>0{index + 1}</i>
          <span><strong>{option.label[language]}</strong>{option.detail ? <small>{option.detail[language]}</small> : null}</span>
          <b aria-hidden="true">↗</b>
        </button>
      ))}
    </div>
  );
}

function ProductVisual({
  projectId,
  primary,
  secondary,
  state,
}: {
  projectId: ProgrammaticProjectId;
  primary: string;
  secondary: string;
  state: number;
}) {
  const { language } = useLanguage();
  if (projectId === "saas") {
    return (
      <div className={`${styles.productVisual} ${styles.dashboardVisual}`}>
        <aside><b>O</b>{["Overview", "Customers", "Runs", "Data"].map((item, index) => <i className={index === 0 ? styles.active : ""} key={item}>{item.slice(0, 1)}</i>)}</aside>
        <div>
          <header><span>ORBIT / {primary.toUpperCase()}</span><b>{state === 2 ? "ALL SYSTEMS CLEAR" : state === 1 ? "RUNNING…" : "LIVE"}</b></header>
          <section><article><small>ACTIVE WORK</small><strong>{primary === "customers" ? "128" : primary === "automation" ? "07" : "24"}</strong><i /></article><article><small>SELECTED FLOW</small><strong>{secondary}</strong><span>Ready to run</span></article></section>
          <ol>{[74, 52, state === 1 ? 88 : 64, 43, 69, 81, 56].map((height, index) => <li style={{ "--bar": `${height}%` } as CSSProperties} key={index} />)}</ol>
        </div>
      </div>
    );
  }
  if (projectId === "education") {
    const metric = primary === "learner" ? 68 : primary === "parent" ? 74 : 12;
    const metricLabel = primary === "learner"
      ? (language === "he" ? "68 אחוז מהמסלול הושלמו" : "68% of pathway complete")
      : primary === "parent"
        ? (language === "he" ? "מגמת שליטה של 74 אחוז" : "74% mastery trend")
        : (language === "he" ? "12 לומדים צריכים בדיקה" : "12 learners need review");
    return (
      <div className={`${styles.productVisual} ${styles.educationVisual}`}>
        <header><span>ATLAS</span><small>{primary.toUpperCase()} VIEW</small></header>
        <div className={styles.lessonRing} role="img" aria-label={metricLabel} style={{ "--lesson-progress": `${metric}%` } as CSSProperties}><i /><strong>{metric}<small>{primary === "teacher" ? (language === "he" ? " לומדים" : " learners") : "%"}</small></strong></div>
        <section><small>NEXT PATHWAY</small><h3>{secondary === "math" ? "Pattern thinking" : secondary === "language" ? "Reading signals" : "Field inquiry"}</h3><div><i /><span>12 MIN LESSON</span></div></section>
        <footer><span>01</span><span className={styles.active}>02</span><span>03</span></footer>
      </div>
    );
  }
  if (projectId === "event") {
    return (
      <div className={`${styles.productVisual} ${styles.eventVisual}`}>
        <span className={styles.eventMarquee}>PULSE / LIVE / PULSE / LIVE /</span>
        <div><small>YOUR DEMO PASS</small><strong>{primary === "day" ? "DAY 01" : primary === "weekend" ? "FULL WEEKEND" : "LIVE STREAM"}</strong><p>{secondary.replace("-", " ")}</p><b>P{state + 1}—26</b></div>
        <i className={styles.eventOrb} aria-hidden="true" />
      </div>
    );
  }
  if (projectId === "local-service") {
    return (
      <div className={`${styles.productVisual} ${styles.fieldVisual}`}>
        <header><b>MEND</b><span>JOB BRIEF / 013</span></header>
        <ol><li className={styles.active}><i>01</i><span>JOB</span><b>{primary}</b></li><li><i>02</i><span>WINDOW</span><b>{secondary}</b></li><li><i>03</i><span>STATUS</span><b>{state === 2 ? "ready" : state === 1 ? "matching" : "open"}</b></li></ol>
        <footer><span>NO ADDRESS COLLECTED</span><i /></footer>
      </div>
    );
  }
  if (projectId === "nonprofit") {
    return (
      <div className={`${styles.productVisual} ${styles.communityVisual}`}>
        <div className={styles.communityMark}><i /><i /><i /><i /></div>
        <small>COMMON / A WAY TO HELP</small>
        <h3>{primary === "people" ? "Show up for people" : primary === "skills" ? "Put your craft to work" : "Make the work possible"}</h3>
        <p>{secondary} · {state === 2 ? "pathway saved" : "orientation included"}</p>
        <footer>{["LISTEN", "MATCH", "BEGIN"].map((item, index) => <span className={index <= state ? styles.active : ""} key={item}>{item}</span>)}</footer>
      </div>
    );
  }
  if (projectId === "b2b") {
    return (
      <div className={`${styles.productVisual} ${styles.b2bVisual}`}>
        <div className={styles.productShape}><i /><i /><span>AX—15</span></div>
        <section><small>CONFIGURATION</small><h3>{primary.toUpperCase()}</h3><dl><div><dt>VOLUME</dt><dd>{secondary}</dd></div><div><dt>COMPATIBILITY</dt><dd>{state === 2 ? "REVIEWED" : "CHECK"}</dd></div><div><dt>REVISION</dt><dd>R.03</dd></div></dl></section>
      </div>
    );
  }
  if (projectId === "marketplace") {
    const activeResult = secondary === "delivery" ? 0 : secondary === "cost" ? 1 : 2;
    const results = [
      { name: "CAT 320 GC", meta: "2023 · 1,240 h", price: "₪418K" },
      { name: "VOLVO EC220", meta: "2022 · 1,880 h", price: "₪389K" },
      { name: "KOMATSU PC210", meta: "2024 · 620 h", price: "₪446K" },
    ];
    return (
      <div className={`${styles.productVisual} ${styles.marketVisual}`}>
        <header><span>FIELD / {primary}</span><b>COMPARE 03</b></header>
        <section>{results.map((result, index) => <article className={index === activeResult ? styles.active : ""} key={result.name}><i>{String(index + 1).padStart(2, "0")}</i><div data-machine={index + 1} /><strong>{result.name}</strong><small>{result.meta}</small><b>{result.price}</b><p>{index === activeResult ? (language === "he" ? "ההתאמה המובילה לכוונה שבחרתם" : "Best fit for the selected intent") : (language === "he" ? "חלופה להשוואה" : "Comparison alternative")}</p></article>)}</section>
      </div>
    );
  }
  return (
    <div className={`${styles.productVisual} ${styles.mobileVisual}`}>
      <div className={styles.phone}>
        <header><b>DAYMARK</b><span>{secondary === "offline" ? "● OFFLINE" : secondary === "weak" ? "◐ WEAK" : "● ONLINE"}</span></header>
        <small>TODAY / FIELD TASK</small><h3>{primary === "inspect" ? "Site inspection" : primary === "handoff" ? "Project handoff" : "Stock count"}</h3>
        <ol><li className={styles.active}><i>✓</i><span>Task opened</span></li><li className={state > 0 ? styles.active : ""}><i>{state > 0 ? "✓" : "2"}</i><span>Saved locally</span></li><li className={state > 1 ? styles.active : ""}><i>{state > 1 ? "✓" : "3"}</i><span>Synced</span></li></ol>
        <footer><i /><i className={styles.active} /><i /></footer>
      </div>
      <span className={styles.syncOrbit}>QUEUE / {state === 1 ? "01" : "00"}</span>
    </div>
  );
}

function DecisionContext({
  projectId,
  primary,
  secondary,
  status,
  access,
}: {
  projectId: ProgrammaticProjectId;
  primary: WorkflowOption;
  secondary: WorkflowOption;
  status: number;
  access?: string;
}) {
  const { language } = useLanguage();
  const labels = language === "he" ? {
    title: "לפני הפעולה / מה חשוב לדעת",
    saas: [["השפעה", "בדיקת תלויות לפני הרצה"], ["בעלות", "מפעיל ואחראי המשך גלויים"], ["התאוששות", status === 2 ? "נוצר יומן פעולה ונקודת שחזור" : "אפשר לעצור ולנסות שוב"]],
    education: [["הצעד הבא", primary.label.he], ["תחום", secondary.label.he], ["תמיכה", status === 2 ? "המסלול נשמר עם נקודת חזרה" : "המלצה מותאמת לתפקיד"]],
    event: [["הכרטיס", primary.label.he], ["הרכב", secondary.label.he], ["נגישות", access === "step-free" ? "מסלול ללא מדרגות" : access === "captions" ? "כתוביות או תרגום" : access === "companion" ? "כרטיס מלווה" : "אפשר להחליט בהמשך"]],
    "local-service": [["סוג עבודה", primary.label.he], ["חלון שירות", secondary.label.he], ["הכנה", status === 2 ? "תקציר מוכן לבדיקת צוות" : "לא נאספו כתובת או פרטים"]],
    nonprofit: [["מסלול", primary.label.he], ["קצב", secondary.label.he], ["היכרות", status === 2 ? "הצעד הבא והציפיות ברורים" : "תפקיד, זמן ותמיכה לפני הרשמה"]],
    b2b: [["יישום", primary.label.he], ["היקף", secondary.label.he], ["בדיקה", status === 2 ? "מפרט מוכן לאישור מקצועי" : "תאימות ותלויות לפני הצעת מחיר"]],
    marketplace: [["קטגוריה", primary.label.he], ["כוונה", secondary.label.he], ["השוואה", status === 2 ? "שלוש חלופות נשמרו עם הקשר" : "התאמה, פשרה וסיבה לבחירה"]],
    "mobile-app": [["משימה", primary.label.he], ["רשת", secondary.label.he], ["שמירה", status === 2 ? "התור הסתנכרן ונשמרה היסטוריה" : "מיקום הנתון ומצב התור גלויים"]],
  } : {
    title: "Before action / what matters",
    saas: [["Impact", "Dependency preflight before the run"], ["Ownership", "Operator and next-step owner stay visible"], ["Recovery", status === 2 ? "Audit record and recovery point created" : "Pause and retry remain available"]],
    education: [["Next step", primary.label.en], ["Subject", secondary.label.en], ["Support", status === 2 ? "Path saved with a return point" : "Recommendation adapts to the role"]],
    event: [["Pass", primary.label.en], ["Attendance", secondary.label.en], ["Access", access === "step-free" ? "Step-free route" : access === "captions" ? "Captions or interpretation" : access === "companion" ? "Companion pass" : "Decide later"]],
    "local-service": [["Job", primary.label.en], ["Service window", secondary.label.en], ["Preparation", status === 2 ? "Brief ready for crew review" : "No address or contact details collected"]],
    nonprofit: [["Pathway", primary.label.en], ["Cadence", secondary.label.en], ["Orientation", status === 2 ? "The next step and expectations are clear" : "Role, time and support before signup"]],
    b2b: [["Application", primary.label.en], ["Volume", secondary.label.en], ["Review", status === 2 ? "Specification ready for expert approval" : "Compatibility and dependencies before quote"]],
    marketplace: [["Category", primary.label.en], ["Intent", secondary.label.en], ["Comparison", status === 2 ? "Three options saved with context" : "Fit, trade-off and reason to choose"]],
    "mobile-app": [["Task", primary.label.en], ["Network", secondary.label.en], ["Storage", status === 2 ? "Queue synced and history preserved" : "Data location and queue state stay visible"]],
  };
  const rows = labels[projectId];

  return (
    <section className={styles.decisionContext} aria-label={labels.title}>
      <span>{labels.title}</span>
      <dl>
        {rows.map(([term, value]) => <div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}
      </dl>
    </section>
  );
}

export function ProgrammaticConceptPage({ projectId }: { projectId: ProgrammaticProjectId }) {
  const { language, direction } = useLanguage();
  const spec = programmaticProjectSpecs[projectId];
  const project = portfolioProjectById[projectId];
  const nextProject = portfolioProjectById[spec.nextProjectId];
  const [primary, setPrimary] = useState(spec.workflow.primaryOptions[0].id);
  const [secondary, setSecondary] = useState(spec.workflow.secondaryOptions[0].id);
  const [access, setAccess] = useState("later");
  const [status, setStatus] = useState(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timerRef.current) clearTimeout(timerRef.current);
  }, []);

  const selectPrimary = (value: string) => { setPrimary(value); setStatus(0); };
  const selectSecondary = (value: string) => { setSecondary(value); setStatus(0); };
  const runDemo = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setStatus(1);
    if (projectId === "mobile-app" && secondary !== "online") return;
    timerRef.current = setTimeout(() => setStatus(2), 720);
  };
  const restoreConnection = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setSecondary("online");
    setStatus(1);
    timerRef.current = setTimeout(() => setStatus(2), 720);
  };
  const reset = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setPrimary(spec.workflow.primaryOptions[0].id);
    setSecondary(spec.workflow.secondaryOptions[0].id);
    setAccess("later");
    setStatus(0);
  };

  const selectedPrimary = spec.workflow.primaryOptions.find((option) => option.id === primary)!;
  const selectedSecondary = spec.workflow.secondaryOptions.find((option) => option.id === secondary)!;
  const currentState = spec.workflow.states[status];
  const interactionText = interactionLabels[projectId][language];
  const text = language === "he" ? {
    notice: "קונספט אינטראקטיבי · הדגמת יכולת, לא אתר לקוח",
    allWork: "כל הפרויקטים",
    build: "יש לכם מערכת לבנות?",
    explore: interactionText.explore,
    choose: interactionText.primary,
    refine: interactionText.secondary,
    state: interactionText.state,
    demo: "הדגמה בלבד · לא נשמר ולא נשלח מידע",
    complete: "הפעולה הושלמה",
    edit: "עריכת הבחירה",
    reconnect: "החזירו חיבור וסנכרנו",
    capability: "יכולת מערכת",
    next: "הפרויקט הבא",
    contact: "ספרו לי מה צריך לבנות",
  } : {
    notice: "Interactive concept · capability demonstration, not a client website",
    allWork: "All projects",
    build: "Have a system to build?",
    explore: interactionText.explore,
    choose: interactionText.primary,
    refine: interactionText.secondary,
    state: interactionText.state,
    demo: "Demonstration only · no information is stored or sent",
    complete: "Action complete",
    edit: "Edit selection",
    reconnect: "Restore connection and sync",
    capability: "System capability",
    next: "Next project",
    contact: "Tell me what you need to build",
  };

  return (
    <main
      className={`${styles.page} ${styles[spec.theme]}`}
      data-portfolio-project={projectId}
      dir={direction}
      style={{ "--program-accent": project.accent } as CSSProperties}
    >
      <aside className={styles.demoBar}>
        <span>{text.notice}</span>
        <div><LanguageSwitcher className={styles.portfolioLanguageSwitcher} /><Link href="/portfolio">{text.allWork}</Link><Link href="/#contact">{text.build}</Link></div>
      </aside>

      <header className={styles.nav}>
        <a href="#top" className={styles.brand}>{project.title}</a>
        <nav aria-label={language === "he" ? "ניווט בפרויקט" : "Project navigation"}>
          <a href="#experience">{text.explore}</a>
          <a href="#system">{language === "he" ? "מה נבנה" : "What gets built"}</a>
          <a href="#next">{text.next}</a>
        </nav>
      </header>

      <section className={styles.hero} id="top" aria-labelledby={`${projectId}-title`}>
        <div className={styles.heroCopy}>
          <p>{spec.hero.eyebrow}</p>
          <span>{spec.code}</span>
          <h1 id={`${projectId}-title`}>{spec.hero.title[language]}<em>{spec.hero.accent[language]}</em></h1>
          <p>{spec.hero.description[language]}</p>
          <a href="#experience">{text.explore}<b aria-hidden="true">↓</b></a>
        </div>
        <ProductVisual projectId={projectId} primary={primary} secondary={secondary} state={status} />
      </section>

      <section className={styles.workflow} id="experience" aria-labelledby={`${projectId}-workflow-title`}>
        <header>
          <span>INTERACTIVE WORKFLOW / {project.index}</span>
          <h2 id={`${projectId}-workflow-title`}>{spec.workflow.title[language]}</h2>
          <p>{spec.workflow.description[language]}</p>
        </header>

        <ol className={styles.progress} aria-label={text.state}>
          {spec.workflow.states.map((item, index) => (
            <li className={index < status ? styles.done : index === status ? styles.active : ""} aria-current={index === status ? "step" : undefined} key={item.id}>
              <i>{String(index + 1).padStart(2, "0")}</i><span><strong>{item.label[language]}</strong><small>{item.description[language]}</small></span>
            </li>
          ))}
        </ol>

        <div className={styles.workflowGrid}>
          <div className={styles.controls}>
            <section>
              <span>{text.choose}</span>
              <ChoiceRail id={`${projectId}-primary`} label={text.choose} options={spec.workflow.primaryOptions} value={primary} onChange={selectPrimary} />
            </section>
            <section>
              <span>{text.refine}</span>
              <ChoiceRail id={`${projectId}-secondary`} label={text.refine} options={spec.workflow.secondaryOptions} value={secondary} onChange={selectSecondary} />
            </section>
            {projectId === "event" ? (
              <section>
                <span>{language === "he" ? "מה יקל על ההשתתפות? · אופציונלי" : "What would make attendance easier? · Optional"}</span>
                <div className={styles.accessChoices} role="radiogroup" aria-label={language === "he" ? "העדפת נגישות" : "Accessibility preference"}>
                  {[
                    { id: "later", he: "אחליט בהמשך", en: "Tell you later" },
                    { id: "step-free", he: "מסלול ללא מדרגות", en: "Step-free route" },
                    { id: "captions", he: "כתוביות / תרגום", en: "Captions / interpreter" },
                    { id: "companion", he: "כרטיס מלווה", en: "Companion pass" },
                  ].map((item) => <button type="button" role="radio" aria-checked={access === item.id} onClick={() => { setAccess(item.id); setStatus(0); }} key={item.id}>{item[language]}</button>)}
                </div>
              </section>
            ) : null}
          </div>

          <article className={styles.livePanel} id={`${projectId}-decision-summary`} role="region" aria-label={text.state} aria-live="polite">
            <span>LIVE / LOCAL DEMO</span>
            <ProductVisual projectId={projectId} primary={primary} secondary={secondary} state={status} />
            <dl>
              <div><dt>{text.choose}</dt><dd>{selectedPrimary.label[language]}</dd></div>
              <div><dt>{text.refine}</dt><dd>{selectedSecondary.label[language]}</dd></div>
              <div><dt>{text.state}</dt><dd>{currentState.label[language]}</dd></div>
            </dl>
            <DecisionContext projectId={projectId} primary={selectedPrimary} secondary={selectedSecondary} status={status} access={access} />
            {status === 2 ? <p className={styles.complete} role="status"><b>✓</b><span><strong>{text.complete}</strong>{spec.workflow.completion[language]}</span></p> : null}
            <div className={styles.liveActions}>
              <button type="button" onClick={runDemo} disabled={status === 1}>{status === 1 ? currentState.label[language] : spec.workflow.action[language]}</button>
              {projectId === "mobile-app" && status === 1 && secondary !== "online" ? <button type="button" onClick={restoreConnection}>{text.reconnect}</button> : null}
              {status === 2 ? <button type="button" onClick={() => setStatus(0)}>{text.edit}</button> : null}
              <button type="button" onClick={reset}>{spec.workflow.reset[language]}</button>
            </div>
            <small>{text.demo}</small>
          </article>
        </div>
      </section>

      <section className={styles.system} id="system" aria-labelledby={`${projectId}-system-title`}>
        <header><span>SYSTEM / NOT JUST SCREENS</span><h2 id={`${projectId}-system-title`}>{spec.system.title[language]}</h2><p>{spec.system.description[language]}</p></header>
        <div>{spec.system.capabilities.map((item) => <article key={item.code}><span>{text.capability} / {item.code}</span><h3>{item.title[language]}</h3><p>{item.detail[language]}</p><i aria-hidden="true">↗</i></article>)}</div>
        <ul aria-label={language === "he" ? "טכנולוגיות ותחומי יכולת" : "Technology and capability tags"}>{project.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
      </section>

      <PortfolioExperienceLayer projectId={projectId} showProjectDeck={false} />

      <section className={styles.next} id="next">
        <div><span>{text.next} / {nextProject.index}</span><p>{nextProject.copy[language].category}</p><h2>{nextProject.title}</h2></div>
        <Link href={`/portfolio/${nextProject.id}`}>{language === "he" ? "פתחו את הפרויקט" : "Open the project"}<b aria-hidden="true">↗</b></Link>
        <Link href="/#contact">{text.contact}<b aria-hidden="true">←</b></Link>
      </section>
    </main>
  );
}
