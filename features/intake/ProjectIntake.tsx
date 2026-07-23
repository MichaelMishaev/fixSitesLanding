"use client";

import { useMemo, useState } from "react";

import styles from "./ProjectIntake.module.css";

type Language = "he" | "en";
type PathId = "existing" | "new" | "product";

const whatsappNumber = "972555030766";
const canonicalUrl = "https://fixsites.maple-group.info/";

const paths: Array<{
  id: PathId;
  he: { label: string; title: string };
  en: { label: string; title: string };
}> = [
  { id: "existing", he: { label: "01", title: "יש לי אתר קיים" }, en: { label: "01", title: "I have an existing website" } },
  { id: "new", he: { label: "02", title: "אני צריך אתר חדש" }, en: { label: "02", title: "I need a new website" } },
  { id: "product", he: { label: "03", title: "אני צריך מוצר, מערכת או אוטומציה" }, en: { label: "03", title: "I need a product, system, or automation" } },
];

const questions: Record<PathId, Array<{ id: string; he: string; en: string; placeholderHe: string; placeholderEn: string }>> = {
  existing: [
    { id: "url", he: "מה כתובת האתר?", en: "What is the website URL?", placeholderHe: "https://…", placeholderEn: "https://…" },
    { id: "problem", he: "מה לא עובד מספיק טוב?", en: "What is not working well enough?", placeholderHe: "למשל: פחות פניות, מובייל מסורבל, מסלול לא ברור", placeholderEn: "For example: fewer leads, awkward mobile flow, unclear journey" },
    { id: "outcome", he: "מה הייתם רוצים שיקרה במקום?", en: "What should happen instead?", placeholderHe: "התוצאה העסקית החשובה ביותר", placeholderEn: "The most important business outcome" },
    { id: "timeline", he: "מתי תרצו להתחיל?", en: "When would you like to start?", placeholderHe: "השבוע / החודש / בודקים אפשרויות", placeholderEn: "This week / this month / exploring options" },
  ],
  new: [
    { id: "business", he: "מה העסק או המוצר?", en: "What is the business or product?", placeholderHe: "מה אתם מציעים ולמי", placeholderEn: "What you offer and to whom" },
    { id: "goal", he: "מה האתר צריך להשיג?", en: "What should the website achieve?", placeholderHe: "לידים / הזמנות / מכירות / הסבר שירות", placeholderEn: "Leads / bookings / sales / explain a service" },
    { id: "content", he: "מה כבר קיים?", en: "What already exists?", placeholderHe: "לוגו, תוכן, תמונות, דומיין או אתר קודם", placeholderEn: "Logo, copy, images, domain, or a previous site" },
    { id: "timeline", he: "מה לוח הזמנים?", en: "What is the timeline?", placeholderHe: "תאריך יעד או טווח גמיש", placeholderEn: "Target date or flexible range" },
  ],
  product: [
    { id: "outcome", he: "מה התוצאה שהמערכת צריכה להשיג?", en: "What outcome should the system achieve?", placeholderHe: "החלטה, פעולה או תהליך שצריך לשפר", placeholderEn: "The decision, action, or process to improve" },
    { id: "users", he: "מי המשתמשים העיקריים?", en: "Who are the primary users?", placeholderHe: "לקוחות, צוות, מנהלים, ספקים או קהילה", placeholderEn: "Customers, staff, managers, vendors, or community" },
    { id: "capabilities", he: "אילו יכולות חייבות להיות במוצר?", en: "Which capabilities are essential?", placeholderHe: "דשבורד, הרשאות, תשלומים, AI, API, אוטומציה…", placeholderEn: "Dashboard, permissions, payments, AI, API, automation…" },
    { id: "timeline", he: "מה חלון הזמן הרצוי?", en: "What is the preferred timeframe?", placeholderHe: "אב־טיפוס, MVP או מוצר מלא", placeholderEn: "Prototype, MVP, or full product" },
  ],
};

export function ProjectIntake({
  language,
  compact = false,
  id = "contact",
}: {
  language: Language;
  compact?: boolean;
  id?: string;
}) {
  const [path, setPath] = useState<PathId>("existing");
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [ready, setReady] = useState(false);
  const copy = language === "he" ? {
    step: "שלוש דרכים להתחיל",
    title: "מאיפה מתחילים?",
    body: "בחרו את סוג הפרויקט. נשאל רק את מה שצריך כדי להכין שיחה ממוקדת.",
    prepare: "הכינו לי הודעת WhatsApp",
    open: "פתחו את ההודעה ב־WhatsApp",
    email: "מעדיפים מייל?",
    privacy: "שום פרט לא נשלח בשלב הזה. המידע נשאר בדפדפן עד שתלחצו על הקישור הסופי.",
    edit: "עריכת התשובות",
    messageStart: "שלום מיכאל, הגעתי דרך תיק העבודות ורוצה לבדוק פרויקט.",
    source: "דוגמאות נוספות:",
  } : {
    step: "Three ways to start",
    title: "Where do we begin?",
    body: "Choose the project type. We only ask what is needed to prepare a focused conversation.",
    prepare: "Prepare my WhatsApp message",
    open: "Open the message in WhatsApp",
    email: "Prefer email?",
    privacy: "Nothing is sent at this stage. The information stays in your browser until you press the final link.",
    edit: "Edit answers",
    messageStart: "Hi Michael, I found you through the portfolio and would like to discuss a project.",
    source: "More examples:",
  };
  const localizedPath = paths.find((item) => item.id === path)?.[language] ?? paths[0][language];
  const activeQuestions = questions[path];
  const message = useMemo(() => {
    const details = activeQuestions
      .map((question) => `${question[language]} ${answers[question.id]?.trim() || "—"}`)
      .join("\n");
    return `${copy.messageStart}\n\n${localizedPath.title}\n${details}\n\n${copy.source} ${canonicalUrl}`;
  }, [activeQuestions, answers, copy.messageStart, copy.source, language, localizedPath.title]);
  const whatsappUrl = ready ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}` : "";

  const selectPath = (nextPath: PathId) => {
    setPath(nextPath);
    setAnswers({});
    setReady(false);
  };

  return (
    <section className={`${styles.intake}${compact ? ` ${styles.compact}` : ""}`} id={id} aria-labelledby={`${id}-heading`}>
      <header className={styles.heading}>
        <span>{copy.step}</span>
        <h2 id={`${id}-heading`}>{copy.title}</h2>
        <p>{copy.body}</p>
      </header>

      <div className={styles.paths} aria-label={language === "he" ? "בחירת סוג פרויקט" : "Choose a project type"}>
        {paths.map((item) => {
          const itemCopy = item[language];
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={path === item.id}
              onClick={() => selectPath(item.id)}
            >
              <span>{itemCopy.label}</span>
              <strong>{itemCopy.title}</strong>
            </button>
          );
        })}
      </div>

      <div className={styles.form}>
        <div className={styles.questions}>
          {activeQuestions.map((question, index) => (
            <label key={question.id}>
              <span><i>0{index + 1}</i>{question[language]}</span>
              <input
                type={question.id === "url" ? "url" : "text"}
                value={answers[question.id] ?? ""}
                placeholder={language === "he" ? question.placeholderHe : question.placeholderEn}
                onChange={(event) => {
                  setAnswers((current) => ({ ...current, [question.id]: event.target.value }));
                  setReady(false);
                }}
              />
            </label>
          ))}
        </div>

        <div className={styles.actions}>
          {!ready ? (
            <button className={styles.prepare} type="button" onClick={() => setReady(true)}>{copy.prepare}</button>
          ) : (
            <>
              <a className={styles.prepare} href={whatsappUrl} target="_blank" rel="noreferrer">{copy.open}</a>
              <button className={styles.edit} type="button" onClick={() => setReady(false)}>{copy.edit}</button>
            </>
          )}
          <a className={styles.email} href="mailto:345287biz@gmail.com"><span>{copy.email}</span><strong>345287biz@gmail.com</strong></a>
        </div>
        <p className={styles.privacy}>{copy.privacy}</p>
      </div>
    </section>
  );
}
