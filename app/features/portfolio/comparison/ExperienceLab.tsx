"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { useLanguage } from "../../../i18n";
import styles from "./ExperienceLab.module.css";

type LabState = "before" | "diagnosis" | "after" | "mobile";
type Localized = { he: string; en: string };

const states: Array<{ id: LabState; index: string; label: Localized; note: Localized }> = [
  { id: "before", index: "01", label: { he: "לפני", en: "Before" }, note: { he: "המסלול הישן", en: "The old journey" } },
  { id: "diagnosis", index: "02", label: { he: "אבחון UX", en: "UX diagnosis" }, note: { he: "מה עוצר לקוחות", en: "What blocks customers" } },
  { id: "after", index: "03", label: { he: "אחרי", en: "After" }, note: { he: "החוויה המשופרת", en: "The improved experience" } },
  { id: "mobile", index: "04", label: { he: "מובייל", en: "Mobile" }, note: { he: "הפעולה במסך קטן", en: "The small-screen path" } },
];

const auditItems: Array<{ title: Localized; body: Localized; severity: "high" | "medium" }> = [
  {
    title: { he: "אין הבטחה ברורה", en: "No clear promise" },
    body: { he: "הכותרת כללית ולא מסבירה למי האתר מיועד או מה יוצא מהפעולה.", en: "The headline is generic and does not explain who the product serves or what the action achieves." },
    severity: "high",
  },
  {
    title: { he: "היררכיה מתחרה", en: "Competing hierarchy" },
    body: { he: "תפריט, כותרת, כפתורים ותוכן מושכים את העין באותה עוצמה.", en: "Navigation, headline, buttons and content all compete at the same visual weight." },
    severity: "high",
  },
  {
    title: { he: "פעולה עמומה", en: "Vague action" },
    body: { he: "״לחצו כאן״ לא מסביר מה יקרה, ולכן קשה להעריך את המחויבות.", en: "“Click here” does not explain what happens next, making the commitment unclear." },
    severity: "high",
  },
  {
    title: { he: "חסר ביטחון", en: "Missing reassurance" },
    body: { he: "אין הוכחה, תהליך או תשובה לחששות לפני הפנייה.", en: "There is no proof, process or reassurance before the enquiry." },
    severity: "medium",
  },
  {
    title: { he: "מובייל הוא העתק", en: "Mobile is only a copy" },
    body: { he: "התוכן נערם, אבל סדר ההחלטה והפעולה לא הותאמו למסך קטן.", en: "Content stacks, but the decision order and primary action were not adapted for a small screen." },
    severity: "medium",
  },
];

export type ExperienceLabProps = {
  imageSrc?: string;
  contactHref?: string;
};

export function ExperienceLab({
  imageSrc = "/media/portfolio-advisory.webp",
  contactHref = "/#contact",
}: ExperienceLabProps) {
  const { language, direction } = useLanguage();
  const [activeState, setActiveState] = useState<LabState>("before");
  const instanceId = useId();

  const copy = language === "he"
    ? {
        eyebrow: "04 / מעבדת לפני ואחרי",
        title: "לא רק יופי.",
        accent: "רואים את ההיגיון.",
        intro: "עברו בין ארבע נקודות מבט כדי לראות איך אבחון הופך דף גנרי למסלול החלטה מקצועי — גם במובייל.",
        controls: "בחירת נקודת מבט",
        beforeEyebrow: "האתר הישן",
        beforeTitle: "ברוכים הבאים לאתר שלנו",
        beforeBody: "אנחנו מציעים פתרונות איכותיים ושירות מקצועי לכל סוגי הלקוחות. צרו איתנו קשר לקבלת פרטים נוספים.",
        beforeAction: "לחצו כאן",
        beforeServices: "השירותים שלנו",
        beforeCards: ["שירות מקצועי", "פתרונות מתקדמים", "יחס אישי"],
        diagnosisTitle: "חמש נקודות חיכוך",
        diagnosisIntro: "האבחון לא מתחיל בצבע. הוא מתחיל בשאלה: מה הלקוח צריך להבין כדי להתקדם בביטחון?",
        high: "קריטי",
        medium: "חשוב",
        afterBadge: "חוויה ממוקדת החלטה",
        afterTitle: "מוצר דיגיטלי שמוביל",
        afterAccent: "מהצורך לתוצאה.",
        afterBody: "אסטרטגיה, UX ופיתוח עובדים יחד כדי להפוך מורכבות למסלול ברור, אמין ושימושי.",
        afterAction: "בואו נגדיר את הצעד הבא",
        afterSecondary: "ראו איך אנחנו עובדים",
        proof: ["מסלול ברור", "היקף מוסכם מראש", "בדיקה במובייל ובמחשב"],
        afterSection: "מה אפשר לבנות",
        afterCards: ["אפליקציות ומערכות", "אוטומציות ואינטגרציות", "אתרים ומסחר"],
        mobileTitle: "אותה החלטה.",
        mobileAccent: "פחות עומס.",
        mobileBody: "במסך קטן שומרים את ההבטחה, ההוכחה והפעולה המרכזית קרוב לאגודל — בלי להסתיר מידע חשוב.",
        mobileAction: "מתחילים בבריף קצר",
        mobileProof: "ללא התחייבות · היקף לפני פיתוח",
        insightLabel: "מה השתנה",
        insights: {
          before: "הדף מציג את העסק, אבל לא עוזר ללקוח להבין התאמה או לבחור צעד.",
          diagnosis: "חמש נקודות החיכוך מסודרות לפי השפעה על ההחלטה, לא לפי העדפה חזותית.",
          after: "הבטחה ממוקדת, הוכחה ופעולה ברורה יוצרות מסלול שניתן לסרוק ולנסות.",
          mobile: "המובייל מקבל היררכיה משלו ופעולה נגישה, לא רק גרסה מוקטנת של הדסקטופ.",
        },
        cta: "רוצים לראות איך האתר שלכם יכול להשתפר?",
        ctaAction: "בקשת אבחון ממוקד",
      }
    : {
        eyebrow: "04 / Before-and-after lab",
        title: "Not just prettier.",
        accent: "See the reasoning.",
        intro: "Switch between four views to see how diagnosis turns a generic page into a professional decision journey—on mobile too.",
        controls: "Choose a perspective",
        beforeEyebrow: "The old website",
        beforeTitle: "Welcome to our website",
        beforeBody: "We offer quality solutions and professional service for every kind of customer. Contact us for more information.",
        beforeAction: "Click here",
        beforeServices: "Our services",
        beforeCards: ["Professional service", "Advanced solutions", "Personal attention"],
        diagnosisTitle: "Five points of friction",
        diagnosisIntro: "The diagnosis does not start with colour. It starts with one question: what must the customer understand to move forward confidently?",
        high: "Critical",
        medium: "Important",
        afterBadge: "Decision-led experience",
        afterTitle: "A digital product that moves",
        afterAccent: "from need to outcome.",
        afterBody: "Strategy, UX and development work together to turn complexity into a clear, credible and useful journey.",
        afterAction: "Define the next step",
        afterSecondary: "See how we work",
        proof: ["Clear journey", "Scope agreed in advance", "Mobile and desktop QA"],
        afterSection: "What we can build",
        afterCards: ["Applications and systems", "Automations and integrations", "Websites and commerce"],
        mobileTitle: "The same decision.",
        mobileAccent: "Less noise.",
        mobileBody: "On small screens, the promise, proof and primary action stay within easy reach—without hiding important information.",
        mobileAction: "Start with a short brief",
        mobileProof: "No obligation · Scope before development",
        insightLabel: "What changed",
        insights: {
          before: "The page introduces the business but does not help customers recognise fit or choose a next step.",
          diagnosis: "Five friction points are ordered by their impact on the decision—not by visual preference.",
          after: "A focused promise, proof and explicit action create a journey that people can scan and try.",
          mobile: "Mobile gets its own hierarchy and reachable action—not a smaller desktop layout.",
        },
        cta: "Want to see how your product could improve?",
        ctaAction: "Request a focused review",
      };

  return (
    <section className={styles.lab} dir={direction} aria-labelledby={`${instanceId}-title`}>
      <header className={styles.header}>
        <div>
          <p>{copy.eyebrow}</p>
          <h2 id={`${instanceId}-title`}>{copy.title} <em>{copy.accent}</em></h2>
        </div>
        <p>{copy.intro}</p>
      </header>

      <div className={styles.controls} role="group" aria-label={copy.controls}>
        {states.map((state) => (
          <button
            type="button"
            aria-pressed={activeState === state.id}
            aria-controls={`${instanceId}-stage`}
            onClick={() => setActiveState(state.id)}
            key={state.id}
          >
            <span>{state.index}</span>
            <strong>{state.label[language]}</strong>
            <small>{state.note[language]}</small>
          </button>
        ))}
      </div>

      <div className={styles.stage} id={`${instanceId}-stage`} data-state={activeState} aria-live="polite">
        {activeState === "before" && (
          <article className={styles.before}>
            <nav aria-label={language === "he" ? "ניווט בדף לדוגמה" : "Example page navigation"}>
              <strong>LOGO</strong>
              <span>{language === "he" ? "דף הבית | אודות | שירותים | צור קשר" : "HOME | ABOUT | SERVICES | CONTACT"}</span>
            </nav>
            <div className={styles.beforeHero}>
              <small>{copy.beforeEyebrow}</small>
              <h3>{copy.beforeTitle}</h3>
              <p>{copy.beforeBody}</p>
              <button type="button">{copy.beforeAction}</button>
            </div>
            <div className={styles.beforeServices}>
              <h4>{copy.beforeServices}</h4>
              <div>{copy.beforeCards.map((card, index) => <article key={card}><span>{index + 1}</span><strong>{card}</strong><p>{language === "he" ? "תיאור קצר של השירות שלנו." : "A short description of our service."}</p></article>)}</div>
            </div>
          </article>
        )}

        {activeState === "diagnosis" && (
          <article className={styles.diagnosis}>
            <header>
              <span>UX DIAGNOSIS / 05</span>
              <h3>{copy.diagnosisTitle}</h3>
              <p>{copy.diagnosisIntro}</p>
            </header>
            <ol>
              {auditItems.map((item, index) => (
                <li key={item.title.en}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <div><strong>{item.title[language]}</strong><p>{item.body[language]}</p></div>
                  <small data-severity={item.severity}>{item.severity === "high" ? copy.high : copy.medium}</small>
                </li>
              ))}
            </ol>
          </article>
        )}

        {activeState === "after" && (
          <article className={styles.after}>
            <div className={styles.afterHero}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={imageSrc} alt="" />
              <div className={styles.afterNav}><strong>MICHAEL / DIGITAL CRAFT</strong><span>WORK · SERVICES · PROCESS</span></div>
              <div className={styles.afterCopy}>
                <small>{copy.afterBadge}</small>
                <h3>{copy.afterTitle} <em>{copy.afterAccent}</em></h3>
                <p>{copy.afterBody}</p>
                <div><Link href={contactHref}>{copy.afterAction}</Link><a href="#portfolio-capabilities">{copy.afterSecondary}</a></div>
              </div>
            </div>
            <ul className={styles.proof}>{copy.proof.map((item) => <li key={item}>{item}</li>)}</ul>
            <div className={styles.afterServices}>
              <span>{copy.afterSection}</span>
              {copy.afterCards.map((card, index) => <article key={card}><small>{String(index + 1).padStart(2, "0")}</small><strong>{card}</strong></article>)}
            </div>
          </article>
        )}

        {activeState === "mobile" && (
          <article className={styles.mobile}>
            <div className={styles.mobileContext}>
              <span>MOBILE / 390</span>
              <h3>{copy.mobileTitle} <em>{copy.mobileAccent}</em></h3>
              <p>{copy.mobileBody}</p>
              <dl>
                <div><dt>01</dt><dd>{language === "he" ? "הבטחה במסך הראשון" : "Promise in the first screen"}</dd></div>
                <div><dt>02</dt><dd>{language === "he" ? "הוכחה לפני הפעולה" : "Proof before action"}</dd></div>
                <div><dt>03</dt><dd>{language === "he" ? "כפתור נגיש לאגודל" : "Thumb-reachable action"}</dd></div>
              </dl>
            </div>
            <div className={styles.phone}>
              <div className={styles.phoneNav}><strong>M</strong><span>MENU</span></div>
              <div className={styles.phoneMedia}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={imageSrc} alt="" />
              </div>
              <div className={styles.phoneCopy}>
                <small>{copy.afterBadge}</small>
                <h4>{copy.afterTitle}<br /><em>{copy.afterAccent}</em></h4>
                <p>{copy.afterBody}</p>
                <ul>{copy.proof.slice(0, 2).map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
              <Link href={contactHref}>{copy.mobileAction}</Link>
              <small className={styles.phoneProof}>{copy.mobileProof}</small>
            </div>
          </article>
        )}
      </div>

      <div className={styles.insight}>
        <span>{copy.insightLabel}</span>
        <p>{copy.insights[activeState]}</p>
        <b>{states.findIndex((state) => state.id === activeState) + 1} / 4</b>
      </div>

      <footer className={styles.cta}>
        <strong>{copy.cta}</strong>
        <Link href={contactHref}>{copy.ctaAction} <span aria-hidden="true">↗</span></Link>
      </footer>
    </section>
  );
}

export default ExperienceLab;
