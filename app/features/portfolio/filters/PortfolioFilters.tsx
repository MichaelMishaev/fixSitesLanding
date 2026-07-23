"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useLanguage } from "../../../i18n";
import {
  portfolioCatalog,
  type PortfolioCatalogItem,
} from "../../../portfolio/portfolioCatalog";
import styles from "./PortfolioFilters.module.css";

type FilterDimension = "goal" | "projectType" | "business" | "platform";
type FilterValue =
  | "leads" | "bookings" | "sales" | "trust" | "operations"
  | "landing" | "website" | "commerce" | "app" | "dashboard"
  | "local" | "professional" | "hospitality" | "brand"
  | "wix" | "custom" | "shopify" | "wordpress";

type Localized = { he: string; en: string };
type Selection = Record<FilterDimension, FilterValue[]>;

const emptySelection: Selection = {
  goal: [],
  projectType: [],
  business: [],
  platform: [],
};

const dimensions: Array<{
  id: FilterDimension;
  label: Localized;
  options: Array<{ id: FilterValue; label: Localized }>;
}> = [
  {
    id: "goal",
    label: { he: "יעד עסקי", en: "Business goal" },
    options: [
      { id: "leads", label: { he: "פניות", en: "Leads" } },
      { id: "bookings", label: { he: "הזמנות", en: "Bookings" } },
      { id: "sales", label: { he: "מכירות", en: "Sales" } },
      { id: "trust", label: { he: "אמון", en: "Trust" } },
      { id: "operations", label: { he: "תפעול", en: "Operations" } },
    ],
  },
  {
    id: "projectType",
    label: { he: "סוג פרויקט", en: "Project type" },
    options: [
      { id: "landing", label: { he: "דף נחיתה", en: "Landing page" } },
      { id: "website", label: { he: "אתר מלא", en: "Full website" } },
      { id: "commerce", label: { he: "חנות", en: "Commerce" } },
      { id: "app", label: { he: "אפליקציה", en: "Application" } },
      { id: "dashboard", label: { he: "דאשבורד", en: "Dashboard" } },
    ],
  },
  {
    id: "business",
    label: { he: "סוג עסק", en: "Business type" },
    options: [
      { id: "local", label: { he: "עסק מקומי", en: "Local business" } },
      { id: "professional", label: { he: "שירות מקצועי", en: "Professional service" } },
      { id: "hospitality", label: { he: "אירוח ופנאי", en: "Hospitality" } },
      { id: "brand", label: { he: "מותג ומסחר", en: "Brand and retail" } },
    ],
  },
  {
    id: "platform",
    label: { he: "פלטפורמה", en: "Platform" },
    options: [
      { id: "wix", label: { he: "Wix", en: "Wix" } },
      { id: "custom", label: { he: "פיתוח מותאם", en: "Custom code" } },
      { id: "shopify", label: { he: "Shopify", en: "Shopify" } },
      { id: "wordpress", label: { he: "WordPress", en: "WordPress" } },
    ],
  },
];

const itemTags: Record<string, Partial<Record<FilterDimension, FilterValue[]>>> = {
  dental: { goal: ["leads", "bookings", "trust"], projectType: ["website", "landing"], business: ["local", "professional"], platform: ["wix", "custom", "wordpress"] },
  restaurant: { goal: ["bookings", "sales"], projectType: ["website", "commerce"], business: ["local", "hospitality"], platform: ["wix", "custom", "wordpress"] },
  architecture: { goal: ["leads", "trust"], projectType: ["website", "landing"], business: ["professional"], platform: ["wix", "custom", "wordpress"] },
  wellness: { goal: ["bookings", "trust"], projectType: ["website", "app"], business: ["local", "hospitality"], platform: ["wix", "custom", "wordpress"] },
  skincare: { goal: ["sales", "trust"], projectType: ["commerce", "website"], business: ["brand"], platform: ["shopify", "custom", "wix"] },
  advisory: { goal: ["leads", "trust", "operations"], projectType: ["website", "landing", "dashboard"], business: ["professional"], platform: ["wix", "custom", "wordpress"] },
  hotel: { goal: ["bookings", "sales", "trust"], projectType: ["website", "commerce"], business: ["hospitality"], platform: ["wix", "custom", "wordpress"] },
  fashion: { goal: ["sales", "trust"], projectType: ["commerce", "website"], business: ["brand"], platform: ["shopify", "custom", "wix"] },
  "real-estate": { goal: ["leads", "trust", "operations"], projectType: ["website", "app", "dashboard"], business: ["professional"], platform: ["custom", "wix", "wordpress"] },
  saas: { goal: ["operations", "leads"], projectType: ["app", "dashboard"], business: ["professional"], platform: ["custom"] },
  education: { goal: ["trust", "operations"], projectType: ["app", "dashboard"], business: ["professional"], platform: ["custom"] },
  event: { goal: ["bookings", "sales"], projectType: ["website", "commerce", "app"], business: ["hospitality", "brand"], platform: ["custom", "wordpress"] },
  "local-service": { goal: ["leads", "bookings", "operations"], projectType: ["website", "app", "dashboard"], business: ["local", "professional"], platform: ["custom", "wix", "wordpress"] },
  nonprofit: { goal: ["trust", "operations"], projectType: ["website", "app", "dashboard"], business: ["professional"], platform: ["custom", "wordpress"] },
  b2b: { goal: ["sales", "leads", "operations"], projectType: ["commerce", "app", "dashboard"], business: ["professional", "brand"], platform: ["custom"] },
  marketplace: { goal: ["sales", "operations"], projectType: ["commerce", "app", "dashboard"], business: ["brand"], platform: ["custom"] },
  "mobile-app": { goal: ["operations"], projectType: ["app", "dashboard"], business: ["local", "professional"], platform: ["custom"] },
};

export type PortfolioFiltersProps = {
  items?: PortfolioCatalogItem[];
  initialSelection?: Partial<Selection>;
};

export function PortfolioFilters({
  items = portfolioCatalog,
  initialSelection,
}: PortfolioFiltersProps) {
  const { language, direction } = useLanguage();
  const [selection, setSelection] = useState<Selection>(() => ({
    goal: initialSelection?.goal ?? [],
    projectType: initialSelection?.projectType ?? [],
    business: initialSelection?.business ?? [],
    platform: initialSelection?.platform ?? [],
  }));

  const activeCount = Object.values(selection).reduce((total, values) => total + values.length, 0);
  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const tags = itemTags[item.id] ?? {};
      return dimensions.every((dimension) => {
        const selected = selection[dimension.id];
        if (selected.length === 0) return true;
        return selected.some((value) => tags[dimension.id]?.includes(value));
      });
    });
  }, [items, selection]);

  const toggle = (dimension: FilterDimension, value: FilterValue) => {
    setSelection((current) => {
      const exists = current[dimension].includes(value);
      return {
        ...current,
        [dimension]: exists
          ? current[dimension].filter((item) => item !== value)
          : [...current[dimension], value],
      };
    });
  };

  const copy = language === "he"
    ? {
        eyebrow: "02 / סינון מדויק",
        title: "בחרו לפי מה",
        accent: "שצריך לעבוד.",
        intro: "אפשר לשלב כמה מסננים. בתוך כל קבוצה מספיקה התאמה אחת; בין הקבוצות התוצאות מצטמצמות.",
        clear: "ניקוי כל המסננים",
        showing: "פרויקטים מתאימים",
        active: "מסננים פעילים",
        open: "לצפייה בפרויקט",
        emptyTitle: "אין כרגע התאמה מדויקת.",
        emptyBody: "נקו מסנן אחד או שלחו בריף — אפשר לבנות שילוב חדש שלא מופיע בתיק העבודות.",
        emptyCta: "שליחת בריף לפרויקט",
      }
    : {
        eyebrow: "02 / Precise filtering",
        title: "Choose by what",
        accent: "needs to work.",
        intro: "Combine several filters. A project can match any choice within a group, while additional groups narrow the results.",
        clear: "Clear all filters",
        showing: "matching projects",
        active: "active filters",
        open: "View project",
        emptyTitle: "There isn’t an exact match yet.",
        emptyBody: "Remove one filter or send a brief—we can build a combination that is not represented in the portfolio yet.",
        emptyCta: "Send a project brief",
      };

  return (
    <section className={styles.filters} dir={direction} aria-labelledby="portfolio-filter-heading">
      <header className={styles.header}>
        <div>
          <p>{copy.eyebrow}</p>
          <h2 id="portfolio-filter-heading">{copy.title} <em>{copy.accent}</em></h2>
        </div>
        <p>{copy.intro}</p>
      </header>

      <div className={styles.filterPanel}>
        {dimensions.map((dimension) => (
          <fieldset key={dimension.id}>
            <legend>{dimension.label[language]}</legend>
            <div>
              {dimension.options.map((option) => {
                const pressed = selection[dimension.id].includes(option.id);
                return (
                  <button
                    type="button"
                    aria-pressed={pressed}
                    onClick={() => toggle(dimension.id, option.id)}
                    key={option.id}
                  >
                    <span aria-hidden="true">{pressed ? "✓" : "+"}</span>
                    {option.label[language]}
                  </button>
                );
              })}
            </div>
          </fieldset>
        ))}
      </div>

      <div className={styles.resultBar} aria-live="polite">
        <p><strong>{String(filteredItems.length).padStart(2, "0")}</strong> {copy.showing}</p>
        <p><strong>{String(activeCount).padStart(2, "0")}</strong> {copy.active}</p>
        <button type="button" onClick={() => setSelection(emptySelection)} disabled={activeCount === 0}>
          {copy.clear}
        </button>
      </div>

      {filteredItems.length > 0 ? (
        <div className={styles.grid}>
          {filteredItems.map((item) => (
            <Link href={`/portfolio/${item.id}`} className={styles.card} key={item.id}>
              <span className={styles.media}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.image} alt="" />
                <b>{item.index}</b>
              </span>
              <span className={styles.cardCopy}>
                <small>{item.copy[language].category}</small>
                <strong>{item.title}</strong>
                <p>{item.copy[language].promise}</p>
                <em>{copy.open} <span aria-hidden="true">↗</span></em>
              </span>
            </Link>
          ))}
        </div>
      ) : (
        <div className={styles.empty} role="status">
          <span>00</span>
          <div><h3>{copy.emptyTitle}</h3><p>{copy.emptyBody}</p></div>
          <Link href="/#contact">{copy.emptyCta}</Link>
        </div>
      )}
    </section>
  );
}

export default PortfolioFilters;
