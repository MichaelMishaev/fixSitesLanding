"use client";

import Link from "next/link";
import { useId, useMemo, useRef, useState } from "react";
import { useLanguage } from "../../../i18n";
import {
  portfolioCatalog,
  type PortfolioCatalogItem,
} from "../../../portfolio/portfolioCatalog";
import styles from "./GoalProjectFinder.module.css";

type ProjectPath = "existing" | "new" | "product";
type ProjectGoal =
  | "leads"
  | "commerce"
  | "booking"
  | "operations"
  | "education"
  | "community";

type Localized = { he: string; en: string };

type MatchProfile = {
  paths: Partial<Record<ProjectPath, number>>;
  goals: Partial<Record<ProjectGoal, number>>;
};

const paths: Array<{ id: ProjectPath; index: string; label: Localized; note: Localized }> = [
  {
    id: "existing",
    index: "01",
    label: { he: "לשפר מוצר קיים", en: "Improve an existing product" },
    note: { he: "אבחון, UX, ביצועים ופיתוח", en: "Audit, UX, performance and development" },
  },
  {
    id: "new",
    index: "02",
    label: { he: "לבנות משהו חדש", en: "Build something new" },
    note: { he: "מאסטרטגיה למוצר עובד", en: "From strategy to a working product" },
  },
  {
    id: "product",
    index: "03",
    label: { he: "מערכת או כלי חכם", en: "Create a system or smart tool" },
    note: { he: "אפליקציה, דאשבורד או אוטומציה", en: "App, dashboard or automation" },
  },
];

const goals: Array<{ id: ProjectGoal; label: Localized; note: Localized }> = [
  { id: "leads", label: { he: "יותר פניות", en: "More leads" }, note: { he: "מסלול המרה ברור", en: "Clear conversion journey" } },
  { id: "commerce", label: { he: "מכירות ותשלום", en: "Sales and payments" }, note: { he: "מסחר ותהליך רכישה", en: "Commerce and checkout" } },
  { id: "booking", label: { he: "הזמנה או רישום", en: "Booking or registration" }, note: { he: "פחות חיכוך בדרך", en: "Less friction to completion" } },
  { id: "operations", label: { he: "תהליך פנימי", en: "Internal operations" }, note: { he: "מערכות, דאטה ואוטומציה", en: "Systems, data and automation" } },
  { id: "education", label: { he: "למידה והדרכה", en: "Learning and education" }, note: { he: "תוכן, התקדמות ואזורים אישיים", en: "Content, progress and portals" } },
  { id: "community", label: { he: "קהילה או אירוע", en: "Community or event" }, note: { he: "הצטרפות, לוח זמנים ופעילות", en: "Joining, schedules and participation" } },
];

const profiles: Record<string, MatchProfile> = {
  dental: { paths: { existing: 3, new: 3 }, goals: { leads: 5, booking: 5 } },
  restaurant: { paths: { existing: 2, new: 4 }, goals: { booking: 5, commerce: 3, community: 2 } },
  architecture: { paths: { existing: 4, new: 4 }, goals: { leads: 5, operations: 2 } },
  wellness: { paths: { existing: 3, new: 4, product: 2 }, goals: { booking: 5, community: 4 } },
  skincare: { paths: { existing: 3, new: 4, product: 2 }, goals: { commerce: 5, education: 3 } },
  advisory: { paths: { existing: 5, new: 3, product: 3 }, goals: { leads: 5, operations: 4 } },
  hotel: { paths: { existing: 3, new: 4, product: 2 }, goals: { booking: 5, commerce: 3 } },
  fashion: { paths: { existing: 3, new: 4 }, goals: { commerce: 5, community: 2 } },
  "real-estate": { paths: { existing: 4, new: 4, product: 3 }, goals: { leads: 5, operations: 3 } },
  saas: { paths: { existing: 4, new: 4, product: 5 }, goals: { operations: 5, leads: 2 } },
  education: { paths: { existing: 3, new: 4, product: 5 }, goals: { education: 5, community: 2, operations: 2 } },
  event: { paths: { existing: 3, new: 4, product: 3 }, goals: { booking: 5, community: 5, commerce: 3 } },
  "local-service": { paths: { existing: 4, new: 4, product: 4 }, goals: { leads: 5, booking: 4, operations: 4 } },
  nonprofit: { paths: { existing: 3, new: 4, product: 4 }, goals: { community: 5, operations: 3, leads: 2 } },
  b2b: { paths: { existing: 4, new: 4, product: 5 }, goals: { commerce: 4, operations: 5, leads: 3 } },
  marketplace: { paths: { existing: 3, new: 4, product: 5 }, goals: { commerce: 5, operations: 4, community: 2 } },
  "mobile-app": { paths: { existing: 4, new: 4, product: 5 }, goals: { operations: 5, community: 3, education: 2 } },
};

const reasonByGoal: Record<ProjectGoal, Localized> = {
  leads: { he: "מדגים איך הופכים עניין לפנייה ברורה", en: "Shows how interest becomes a clear enquiry" },
  commerce: { he: "מדגים בחירה, הקשר ומסלול רכישה", en: "Shows selection, context and a purchase journey" },
  booking: { he: "מדגים מעבר קצר מהחלטה להזמנה", en: "Shows a short path from decision to booking" },
  operations: { he: "מדגים איך מורכבות הופכת לכלי שימושי", en: "Shows how complexity becomes a useful tool" },
  education: { he: "מדגים גילוי מודרך והסבר בזמן הנכון", en: "Shows guided discovery and timely explanation" },
  community: { he: "מדגים חוויה שמחברת אנשים לפעולה", en: "Shows an experience that moves people to participate" },
};

export type GoalProjectFinderProps = {
  items?: PortfolioCatalogItem[];
  contactHref?: string;
};

export function GoalProjectFinder({
  items = portfolioCatalog,
  contactHref = "/#contact",
}: GoalProjectFinderProps) {
  const { language, direction } = useLanguage();
  const [path, setPath] = useState<ProjectPath>("new");
  const [goal, setGoal] = useState<ProjectGoal>("leads");
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const resultId = useId();
  const resultsRef = useRef<HTMLDivElement>(null);

  const matches = useMemo(() => {
    return [...items]
      .map((item, order) => ({
        item,
        order,
        score: (profiles[item.id]?.paths[path] ?? 0) + (profiles[item.id]?.goals[goal] ?? 0),
      }))
      .sort((a, b) => b.score - a.score || a.order - b.order)
      .slice(0, 3);
  }, [goal, items, path]);

  const copy = language === "he"
    ? {
        eyebrow: "01 / מצאו את הדרך הנכונה",
        title: "מה אתם רוצים",
        accent: "שהמוצר יעשה?",
        intro: "בחרו את מצב הפרויקט ואת היעד העסקי. מיד נציג שלוש חוויות שמדגימות את הכיוון.",
        pathLegend: "מאיפה מתחילים?",
        goalLegend: "מה התוצאה החשובה ביותר?",
        submit: "הציגו פרויקטים מתאימים",
        results: "שלושה כיוונים שכדאי לפתוח",
        resultNote: "ההתאמה מבוססת על סוג הפרויקט והיעד שבחרתם.",
        open: "פתחו את החוויה",
        contact: "צריכים שילוב אחר? ספרו לנו על הפרויקט",
      }
    : {
        eyebrow: "01 / Find the right direction",
        title: "What should your",
        accent: "product accomplish?",
        intro: "Choose your project stage and primary business goal. We’ll surface three experiences that demonstrate the direction.",
        pathLegend: "Where are you starting?",
        goalLegend: "Which outcome matters most?",
        submit: "Show matching projects",
        results: "Three directions worth opening",
        resultNote: "Matches are based on the project type and outcome you selected.",
        open: "Open the experience",
        contact: "Need a different combination? Tell us about the project",
      };

  const updatePath = (next: ProjectPath) => {
    setPath(next);
    setHasSubmitted(false);
  };

  const updateGoal = (next: ProjectGoal) => {
    setGoal(next);
    setHasSubmitted(false);
  };

  const showResults = () => {
    setHasSubmitted(true);
    window.requestAnimationFrame(() => resultsRef.current?.focus());
  };

  return (
    <section className={styles.finder} dir={direction} aria-labelledby={`${resultId}-title`}>
      <header className={styles.header}>
        <p className={styles.eyebrow}>{copy.eyebrow}</p>
        <h2 id={`${resultId}-title`}>
          {copy.title} <em>{copy.accent}</em>
        </h2>
        <p className={styles.intro}>{copy.intro}</p>
      </header>

      <div className={styles.question}>
        <fieldset>
          <legend>{copy.pathLegend}</legend>
          <div className={styles.pathGrid}>
            {paths.map((option) => (
              <button
                className={styles.choice}
                type="button"
                aria-pressed={path === option.id}
                onClick={() => updatePath(option.id)}
                key={option.id}
              >
                <span>{option.index}</span>
                <strong>{option.label[language]}</strong>
                <small>{option.note[language]}</small>
                <i aria-hidden="true" />
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend>{copy.goalLegend}</legend>
          <div className={styles.goalGrid}>
            {goals.map((option) => (
              <button
                className={styles.goal}
                type="button"
                aria-pressed={goal === option.id}
                onClick={() => updateGoal(option.id)}
                key={option.id}
              >
                <strong>{option.label[language]}</strong>
                <small>{option.note[language]}</small>
              </button>
            ))}
          </div>
        </fieldset>

        <button
          className={styles.submit}
          type="button"
          aria-controls={`${resultId}-results`}
          aria-expanded={hasSubmitted}
          onClick={showResults}
        >
          <span>{copy.submit}</span>
          <b aria-hidden="true">↘</b>
        </button>
      </div>

      <div
        className={styles.results}
        id={`${resultId}-results`}
        ref={resultsRef}
        hidden={!hasSubmitted}
        tabIndex={-1}
        aria-live="polite"
      >
        <div className={styles.resultsHead}>
          <div>
            <span>03 / MATCHES</span>
            <h3>{copy.results}</h3>
          </div>
          <p>{copy.resultNote}</p>
        </div>
        <div className={styles.matchList}>
          {matches.map(({ item }, index) => (
            <Link className={styles.match} href={`/portfolio/${item.id}`} key={item.id}>
              <span className={styles.matchImage}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.image} alt="" />
                <b>{String(index + 1).padStart(2, "0")}</b>
              </span>
              <span className={styles.matchCopy}>
                <small>{item.copy[language].category}</small>
                <strong>{item.title}</strong>
                <p>{reasonByGoal[goal][language]}. {item.copy[language].promise}</p>
                <em>{copy.open} <span aria-hidden="true">↗</span></em>
              </span>
            </Link>
          ))}
        </div>
        <Link className={styles.contact} href={contactHref}>{copy.contact} <span aria-hidden="true">←</span></Link>
      </div>
    </section>
  );
}

export default GoalProjectFinder;
