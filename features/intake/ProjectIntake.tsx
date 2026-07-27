"use client";

import { useMemo, useState } from "react";

import styles from "./ProjectIntake.module.css";

type Language = "he" | "en";
type PathId = "existing" | "new" | "product";

const whatsappNumber = "972555030746";
const canonicalUrl = "https://fixsites.maple-group.info/";

const paths: Array<{
  id: PathId;
  he: { label: string; title: string };
  en: { label: string; title: string };
}> = [
  { id: "existing", he: { label: "01", title: "העמוד נראה מיושן" }, en: { label: "01", title: "The page looks outdated" } },
  { id: "new", he: { label: "02", title: "המסר או הפעולה לא ברורים" }, en: { label: "02", title: "The message or action is unclear" } },
  { id: "product", he: { label: "03", title: "המובייל או הטופס מסורבלים" }, en: { label: "03", title: "Mobile or the form is awkward" } },
];

const questions: Record<PathId, Array<{ id: string; he: string; en: string; placeholderHe: string; placeholderEn: string }>> = {
  existing: [
    { id: "url", he: "מה כתובת דף הנחיתה?", en: "What is the landing page URL?", placeholderHe: "https://…", placeholderEn: "https://…" },
    { id: "problem", he: "מה גורם לדף להרגיש מיושן?", en: "What makes the page feel outdated?", placeholderHe: "למשל: העיצוב, התמונות או סדר התוכן", placeholderEn: "For example: the design, imagery, or content order" },
  ],
  new: [
    { id: "url", he: "מה כתובת דף הנחיתה?", en: "What is the landing page URL?", placeholderHe: "https://…", placeholderEn: "https://…" },
    { id: "offer", he: "מה הלקוח צריך להבין או לעשות?", en: "What should a visitor understand or do?", placeholderHe: "למשל: להבין את השירות ולשלוח פנייה", placeholderEn: "For example: understand the service and enquire" },
  ],
  product: [
    { id: "url", he: "מה כתובת דף הנחיתה?", en: "What is the landing page URL?", placeholderHe: "https://…", placeholderEn: "https://…" },
    { id: "device", he: "איפה החיכוך מורגש?", en: "Where is the friction most visible?", placeholderHe: "טלפון מסוים, טופס, כפתור או דפדפן", placeholderEn: "A device, form, button, or browser" },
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
    step: "אבחון ראשוני",
    title: "שלחו את דף הנחיתה לבדיקה.",
    body: "בחרו את הבעיה המרכזית, הוסיפו קישור והכינו הודעת ווטסאפ מסודרת. שום דבר לא נשלח בלי לחיצה שלכם.",
    prepare: "הכינו לי הודעת WhatsApp",
    addLink: "הוסיפו קישור כדי להכין הודעה",
    open: "פתחו את ההודעה ב־WhatsApp",
    email: "מעדיפים מייל?",
    privacy: "שום פרט לא נשלח בשלב הזה. המידע נשאר בדפדפן עד שתלחצו על הקישור הסופי.",
    edit: "עריכת התשובות",
    messageStart: "שלום מיכאל, אשמח לקבל אבחון ראשוני לדף נחיתה קיים.",
    source: "מקור הפנייה:",
  } : {
    step: "Initial review",
    title: "Send your landing page for review.",
    body: "Choose the main issue, add the link, and prepare a structured WhatsApp message. Nothing is sent without your click.",
    prepare: "Prepare my WhatsApp message",
    addLink: "Add the link to prepare your message",
    open: "Open the message in WhatsApp",
    email: "Prefer email?",
    privacy: "Nothing is sent at this stage. The information stays in your browser until you press the final link.",
    edit: "Edit answers",
    messageStart: "Hi Michael, I’d like an initial review of an existing landing page.",
    source: "Source:",
  };
  const localizedPath = paths.find((item) => item.id === path)?.[language] ?? paths[0][language];
  const activeQuestions = questions[path];
  const canPrepare = Boolean(answers.url?.trim());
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

      <div className={styles.paths} aria-label={language === "he" ? "בחירת הבעיה המרכזית בדף" : "Choose the page’s main issue"}>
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
                required={question.id === "url"}
                aria-required={question.id === "url"}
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
            <button className={styles.prepare} type="button" disabled={!canPrepare} onClick={() => setReady(true)}>
              {canPrepare ? copy.prepare : copy.addLink}
            </button>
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
