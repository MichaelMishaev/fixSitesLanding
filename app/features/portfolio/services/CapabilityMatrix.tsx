"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { useLanguage } from "../../../i18n";
import styles from "./CapabilityMatrix.module.css";

type Localized = { he: string; en: string };

type Capability = {
  id: string;
  title: Localized;
  summary: Localized;
  timeline: Localized;
  deliverables: Localized[];
  tools: string[];
};

const capabilities: Capability[] = [
  {
    id: "web",
    title: { he: "אתרים ודפי נחיתה", en: "Websites and landing pages" },
    summary: {
      he: "אתר חדש או מסלול שיווקי מדויק, עם תוכן, עיצוב, פיתוח ובדיקות.",
      en: "A new website or focused marketing journey, including content, design, development and QA.",
    },
    timeline: { he: "2–6 שבועות", en: "2–6 weeks" },
    deliverables: [
      { he: "ארכיטקטורת תוכן ומסלול המרה", en: "Content architecture and conversion journey" },
      { he: "עיצוב רספונסיבי ו־RTL/LTR", en: "Responsive RTL/LTR interface" },
      { he: "פיתוח, אנליטיקה והכנה לפרסום", en: "Development, analytics and launch preparation" },
    ],
    tools: ["Wix", "Next.js", "WordPress"],
  },
  {
    id: "apps",
    title: { he: "אפליקציות ומערכות", en: "Applications and systems" },
    summary: {
      he: "מוצר דיגיטלי מלא: ממשק משתמש, לוגיקה עסקית, שרת, הרשאות ומסד נתונים.",
      en: "A complete digital product: interface, business logic, backend, permissions and database.",
    },
    timeline: { he: "6–16 שבועות", en: "6–16 weeks" },
    deliverables: [
      { he: "אפיון זרימות ותפקידי משתמש", en: "Flow and user-role specification" },
      { he: "Frontend, API, backend ומסד נתונים", en: "Frontend, API, backend and database" },
      { he: "בדיקות, ניטור ותהליך מסירה", en: "Testing, monitoring and handoff workflow" },
    ],
    tools: ["React", "Node.js", "PostgreSQL"],
  },
  {
    id: "dashboards",
    title: { he: "דאשבורדים וכלים פנימיים", en: "Dashboards and internal tools" },
    summary: {
      he: "ממשקים שמרכזים נתונים, משימות ותהליכים כדי שצוותים יעבדו מהר וברור.",
      en: "Interfaces that bring data, tasks and workflows together so teams can work quickly and clearly.",
    },
    timeline: { he: "3–10 שבועות", en: "3–10 weeks" },
    deliverables: [
      { he: "מודל מידע והרשאות", en: "Information model and permissions" },
      { he: "טבלאות, חיפוש, סינון ופעולות מרובות", en: "Tables, search, filters and bulk actions" },
      { he: "תצוגות KPI ודוחות שימושיים", en: "Useful KPI views and reports" },
    ],
    tools: ["TypeScript", "SQL", "Charts"],
  },
  {
    id: "automation",
    title: { he: "אוטומציות ואינטגרציות", en: "Automations and integrations" },
    summary: {
      he: "חיבור מערכות, APIs ותהליכים אוטומטיים שמחליפים עבודה ידנית וחוסכים טעויות.",
      en: "Connected systems, APIs and automated workflows that replace manual work and reduce errors.",
    },
    timeline: { he: "2–8 שבועות", en: "2–8 weeks" },
    deliverables: [
      { he: "מיפוי התהליך והחריגים", en: "Workflow and exception mapping" },
      { he: "Webhooks, APIs ומשימות רקע", en: "Webhooks, APIs and background jobs" },
      { he: "לוגים, התראות ומסלול התאוששות", en: "Logs, alerts and recovery path" },
    ],
    tools: ["REST", "Webhooks", "Queues"],
  },
  {
    id: "commerce",
    title: { he: "מסחר, הזמנות ותשלומים", en: "Commerce, booking and payments" },
    summary: {
      he: "חוויית קנייה או הזמנה בטוחה, מהגילוי ועד אישור העסקה והמשך הטיפול.",
      en: "A reliable buying or booking experience, from discovery to confirmation and fulfilment.",
    },
    timeline: { he: "4–12 שבועות", en: "4–12 weeks" },
    deliverables: [
      { he: "קטלוג, זמינות וחיפוש", en: "Catalogue, availability and search" },
      { he: "עגלה, תשלום או שמירת מקום", en: "Cart, payment or reservation" },
      { he: "אישורים, מיילים ותפעול הזמנות", en: "Confirmations, emails and order operations" },
    ],
    tools: ["Shopify", "Stripe", "Custom"],
  },
  {
    id: "ai",
    title: { he: "תהליכי AI וכלים חכמים", en: "AI workflows and smart tools" },
    summary: {
      he: "שילוב מודלים בתהליך קיים או בניית כלי חדש עם בקרה, מקורות ותוצאה שאפשר לסמוך עליה.",
      en: "Add models to an existing workflow or build a new tool with controls, sources and dependable output.",
    },
    timeline: { he: "4–12 שבועות", en: "4–12 weeks" },
    deliverables: [
      { he: "הגדרת משימה, נתונים ומדדי איכות", en: "Task, data and quality-metric definition" },
      { he: "סוכנים, חיפוש, כלים וזרימות אישור", en: "Agents, retrieval, tools and approval flows" },
      { he: "הערכה, הגנות וניטור עלויות", en: "Evaluation, safeguards and cost monitoring" },
    ],
    tools: ["OpenAI", "Claude", "RAG"],
  },
  {
    id: "localization",
    title: { he: "RTL וריבוי שפות", en: "RTL and multilingual products" },
    summary: {
      he: "התאמה אמיתית לעברית, אנגלית ושפות נוספות — במבנה, בניווט, בתוכן ובנגישות.",
      en: "Real Hebrew, English and multilingual support across structure, navigation, content and accessibility.",
    },
    timeline: { he: "2–6 שבועות", en: "2–6 weeks" },
    deliverables: [
      { he: "מערכת תוכן ותרגום ניתנת לתחזוקה", en: "Maintainable content and translation system" },
      { he: "בדיקות כיוון, גלישה ומחרוזות ארוכות", en: "Direction, navigation and long-copy QA" },
      { he: "תיקוני נגישות וטיפוגרפיה", en: "Accessibility and typography corrections" },
    ],
    tools: ["i18n", "RTL", "Accessibility"],
  },
  {
    id: "improvement",
    title: { he: "שיפור מוצר קיים", en: "Existing product improvement" },
    summary: {
      he: "אבחון, תיקון ופיתוח ממוקד של חוויית משתמש, קוד, ביצועים ואמינות.",
      en: "Focused diagnosis and improvement of UX, code, performance and reliability.",
    },
    timeline: { he: "1–8 שבועות", en: "1–8 weeks" },
    deliverables: [
      { he: "ביקורת UX וקוד עם סדר עדיפויות", en: "Prioritised UX and code review" },
      { he: "תיקונים ממוקדים ובדיקות רגרסיה", en: "Focused fixes and regression tests" },
      { he: "מדידה לפני ואחרי ותיעוד", en: "Before-and-after measurement and documentation" },
    ],
    tools: ["Audit", "Testing", "Performance"],
  },
];

export type CapabilityMatrixProps = {
  contactHref?: string;
  defaultOpenId?: string;
};

export function CapabilityMatrix({
  contactHref = "/#contact",
  defaultOpenId = "apps",
}: CapabilityMatrixProps) {
  const { language, direction } = useLanguage();
  const [openId, setOpenId] = useState<string | null>(defaultOpenId);
  const instanceId = useId();

  const copy = language === "he"
    ? {
        eyebrow: "03 / שירותים ויכולות",
        title: "מה אפשר",
        accent: "לבנות יחד?",
        intro: "לא רק אתרי תדמית. אפשר לתכנן ולפתח מוצרים שלמים — מהממשק ועד הנתונים, האוטומציה, ה־AI והפרסום.",
        deliverables: "מה מקבלים",
        rhythm: "קצב טיפוסי",
        stack: "יכולות רלוונטיות",
        expand: "פתיחת פרטי השירות",
        collapse: "סגירת פרטי השירות",
        ctaLead: "לא מצאתם את הקטגוריה המדויקת?",
        ctaTitle: "ספרו מה צריך לעבוד.",
        cta: "מתחילים בבריף קצר",
        footnote: "הטווחים הם נקודת פתיחה בלבד. היקף, לוח זמנים ומחיר נקבעים בכתב לפני שמתחילים.",
      }
    : {
        eyebrow: "03 / Services and capabilities",
        title: "What can we",
        accent: "build together?",
        intro: "Beyond marketing websites, we can design and develop complete products—from interface and data to automation, AI and launch.",
        deliverables: "What you receive",
        rhythm: "Typical rhythm",
        stack: "Relevant capabilities",
        expand: "Open service details",
        collapse: "Close service details",
        ctaLead: "Don’t see the exact category?",
        ctaTitle: "Tell us what needs to work.",
        cta: "Start with a short brief",
        footnote: "Timelines are a starting point only. Scope, schedule and price are agreed in writing before work begins.",
      };

  return (
    <section className={styles.services} dir={direction} aria-labelledby={`${instanceId}-title`}>
      <header className={styles.header}>
        <div>
          <p>{copy.eyebrow}</p>
          <h2 id={`${instanceId}-title`}>{copy.title} <em>{copy.accent}</em></h2>
        </div>
        <p>{copy.intro}</p>
      </header>

      <div className={styles.matrix}>
        <div className={styles.columns} aria-hidden="true">
          <span>{language === "he" ? "תחום" : "Capability"}</span>
          <span>{language === "he" ? "מה זה פותר" : "What it solves"}</span>
          <span>{copy.rhythm}</span>
          <span />
        </div>
        {capabilities.map((capability, index) => {
          const isOpen = openId === capability.id;
          const panelId = `${instanceId}-${capability.id}`;
          return (
            <article className={styles.row} data-open={isOpen} key={capability.id}>
              <button
                className={styles.summary}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                aria-label={`${isOpen ? copy.collapse : copy.expand}: ${capability.title[language]}`}
                onClick={() => setOpenId(isOpen ? null : capability.id)}
              >
                <span className={styles.title}><b>{String(index + 1).padStart(2, "0")}.</b><strong>{capability.title[language]}</strong></span>
                <span className={styles.description}>{capability.summary[language]}</span>
                <span className={styles.timeline}>{capability.timeline[language]}</span>
                <span className={styles.toggle} aria-hidden="true">{isOpen ? "−" : "+"}</span>
              </button>
              <div className={styles.detail} id={panelId} hidden={!isOpen}>
                <div>
                  <small>{copy.deliverables}</small>
                  <ol>
                    {capability.deliverables.map((deliverable, itemIndex) => (
                      <li key={deliverable.en}><span>{String(itemIndex + 1).padStart(2, "0")}</span>{deliverable[language]}</li>
                    ))}
                  </ol>
                </div>
                <div>
                  <small>{copy.stack}</small>
                  <ul>{capability.tools.map((tool) => <li key={tool}>{tool}</li>)}</ul>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <footer className={styles.cta}>
        <div><span>{copy.ctaLead}</span><strong>{copy.ctaTitle}</strong></div>
        <Link href={contactHref}>{copy.cta} <span aria-hidden="true">↗</span></Link>
        <small>{copy.footnote}</small>
      </footer>
    </section>
  );
}

export default CapabilityMatrix;
