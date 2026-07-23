"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useLanguage } from "../../../i18n";
import {
  portfolioCatalog,
  type PortfolioCatalogItem,
} from "../../../portfolio/portfolioCatalog";
import styles from "./PortfolioFilters.module.css";

type Localized = { he: string; en: string };
type CategoryId = "all" | "websites" | "systems" | "commerce" | "mobile";

const categories: Array<{
  id: CategoryId;
  label: Localized;
  matches: (item: PortfolioCatalogItem) => boolean;
}> = [
  { id: "all", label: { he: "הכל", en: "All projects" }, matches: () => true },
  {
    id: "websites",
    label: { he: "אתרים לעסקים", en: "Business websites" },
    matches: (item) => ["marketing-site", "booking", "workflow"].includes(item.kind),
  },
  {
    id: "systems",
    label: { he: "מערכות ואפליקציות", en: "Apps & systems" },
    matches: (item) => item.capabilities.some((capability) =>
      ["web-apps", "dashboards", "automation", "data-systems"].includes(capability)),
  },
  {
    id: "commerce",
    label: { he: "מסחר והזמנות", en: "Commerce & booking" },
    matches: (item) => ["commerce", "marketplace", "booking"].includes(item.kind),
  },
  {
    id: "mobile",
    label: { he: "מובייל", en: "Mobile" },
    matches: (item) => item.capabilities.includes("mobile-products"),
  },
];

export type PortfolioFiltersProps = {
  items?: PortfolioCatalogItem[];
  initialCategory?: CategoryId;
};

export function PortfolioFilters({
  items = portfolioCatalog,
  initialCategory = "all",
}: PortfolioFiltersProps) {
  const { language, direction } = useLanguage();
  const [category, setCategory] = useState<CategoryId>(initialCategory);

  const filteredItems = useMemo(() => {
    const selectedCategory = categories.find((option) => option.id === category) ?? categories[0];
    return items.filter(selectedCategory.matches);
  }, [category, items]);

  const copy = language === "he"
    ? {
        eyebrow: "01 / פרויקטים",
        title: "בוחרים סוג.",
        accent: "פותחים פרויקט.",
        intro: "בלי שאלון ובלי מסננים מורכבים. בחרו קטגוריה אחת וראו מיד דוגמאות שאפשר לפתוח ולנסות.",
        categoryLabel: "סינון לפי סוג פרויקט",
        showing: "פרויקטים להצגה",
        open: "לצפייה בפרויקט",
      }
    : {
        eyebrow: "01 / Selected projects",
        title: "Choose a type.",
        accent: "Open a project.",
        intro: "No questionnaire and no complex filters. Pick one category and immediately browse examples you can open and try.",
        categoryLabel: "Filter by project type",
        showing: "projects shown",
        open: "View project",
      };

  return (
    <section
      className={styles.filters}
      dir={direction}
      id="project-finder"
      aria-labelledby="portfolio-filter-heading"
    >
      <header className={styles.header}>
        <div>
          <p>{copy.eyebrow}</p>
          <h2 id="portfolio-filter-heading">{copy.title} <em>{copy.accent}</em></h2>
        </div>
        <p>{copy.intro}</p>
      </header>

      <div className={styles.controls}>
        <div className={styles.tabs} role="tablist" aria-label={copy.categoryLabel}>
          {categories.map((option) => {
            const selected = category === option.id;
            const count = items.filter(option.matches).length;
            return (
              <button
                type="button"
                role="tab"
                id={`portfolio-category-${option.id}`}
                aria-controls="portfolio-project-grid"
                aria-selected={selected}
                onClick={() => setCategory(option.id)}
                key={option.id}
              >
                <span>{option.label[language]}</span>
                <small>{String(count).padStart(2, "0")}</small>
              </button>
            );
          })}
        </div>
        <p className={styles.resultCount} aria-live="polite">
          <strong>{String(filteredItems.length).padStart(2, "0")}</strong>
          <span>{copy.showing}</span>
        </p>
      </div>

      <div
        className={styles.grid}
        id="portfolio-project-grid"
        role="tabpanel"
        aria-labelledby={`portfolio-category-${category}`}
      >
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
    </section>
  );
}

export default PortfolioFilters;
