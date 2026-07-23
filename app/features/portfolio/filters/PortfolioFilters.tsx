"use client";

import Link from "next/link";
import type { CSSProperties, KeyboardEvent } from "react";
import { useMemo, useState } from "react";
import { useLanguage } from "../../../i18n";
import {
  portfolioCatalog,
  type PortfolioCatalogItem,
} from "../../../portfolio/portfolioCatalog";
import styles from "./PortfolioFilters.module.css";

type Localized = { he: string; en: string };
type CategoryId = "featured" | "websites" | "commerce" | "systems" | "mobile" | "all";

const categories: Array<{
  id: CategoryId;
  label: Localized;
  matches: (item: PortfolioCatalogItem) => boolean;
}> = [
  {
    id: "featured",
    label: { he: "נבחרים", en: "Featured" },
    matches: (item) => ["architecture", "restaurant", "skincare", "saas", "marketplace", "mobile-app"].includes(item.id),
  },
  {
    id: "websites",
    label: { he: "אתרים ופניות", en: "Websites & leads" },
    matches: (item) => ["dental", "architecture", "advisory", "local-service", "nonprofit"].includes(item.id),
  },
  {
    id: "commerce",
    label: { he: "חנויות והזמנות", en: "Shops & booking" },
    matches: (item) => ["restaurant", "wellness", "skincare", "hotel", "fashion", "event"].includes(item.id),
  },
  {
    id: "systems",
    label: { he: "מערכות ואוטומציה", en: "Systems & automation" },
    matches: (item) => ["real-estate", "saas", "education", "b2b", "marketplace"].includes(item.id),
  },
  {
    id: "mobile",
    label: { he: "מובייל ו־PWA", en: "Mobile & PWA" },
    matches: (item) => item.id === "mobile-app",
  },
  { id: "all", label: { he: "כל 17 הפרויקטים", en: "All 17 projects" }, matches: () => true },
];

export type PortfolioFiltersProps = {
  items?: PortfolioCatalogItem[];
  initialCategory?: CategoryId;
};

export function PortfolioFilters({
  items = portfolioCatalog,
  initialCategory = "featured",
}: PortfolioFiltersProps) {
  const { language, direction } = useLanguage();
  const [category, setCategory] = useState<CategoryId>(initialCategory);
  const selectedCategory = categories.find((option) => option.id === category) ?? categories[0];

  const filteredItems = useMemo(() => {
    return items.filter(selectedCategory.matches);
  }, [items, selectedCategory]);

  const moveBetweenCategories = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const nextKey = direction === "rtl" ? "ArrowLeft" : "ArrowRight";
    const previousKey = direction === "rtl" ? "ArrowRight" : "ArrowLeft";
    let nextIndex = index;

    if (event.key === nextKey) nextIndex = (index + 1) % categories.length;
    else if (event.key === previousKey) nextIndex = (index - 1 + categories.length) % categories.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = categories.length - 1;
    else return;

    event.preventDefault();
    const nextCategory = categories[nextIndex];
    setCategory(nextCategory.id);
    window.requestAnimationFrame(() => {
      document.getElementById(`portfolio-category-${nextCategory.id}`)?.focus();
    });
  };

  const copy = language === "he"
    ? {
        eyebrow: "01 / בחרנו לכם נקודת התחלה",
        title: "פתחו פרויקט.",
        accent: "נסו את החוויה.",
        intro: "כל כרטיס מוביל לעמוד מלא ואינטראקטיבי. התחילו מהנבחרים, או עברו ישר לסוג הפרויקט שאתם צריכים.",
        categoryLabel: "בחירת סוג פרויקט",
        showing: "פרויקטים בקטגוריה",
        deliverable: "מה נבנה",
        open: "פתיחת הפרויקט",
        demo: "דמו אינטראקטיבי",
      }
    : {
        eyebrow: "01 / A clear place to start",
        title: "Open a project.",
        accent: "Try the experience.",
        intro: "Every card opens a complete interactive page. Start with the selected work or jump directly to the project type you need.",
        categoryLabel: "Choose a project type",
        showing: "projects in this category",
        deliverable: "What was built",
        open: "Open project",
        demo: "Interactive demo",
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
          {categories.map((option, index) => {
            const selected = category === option.id;
            const count = items.filter(option.matches).length;
            return (
              <button
                type="button"
                role="tab"
                id={`portfolio-category-${option.id}`}
                aria-controls="portfolio-project-grid"
                aria-selected={selected}
                tabIndex={selected ? 0 : -1}
                onClick={() => setCategory(option.id)}
                onKeyDown={(event) => moveBetweenCategories(event, index)}
                key={option.id}
              >
                <span>{option.label[language]}</span>
                <small aria-hidden="true">{String(count).padStart(2, "0")}</small>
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
        data-single={filteredItems.length === 1}
      >
        {filteredItems.map((item) => (
          <Link
            href={`/portfolio/${item.id}`}
            className={styles.card}
            key={item.id}
            style={{ "--project-accent": item.accent } as CSSProperties}
          >
            <span className={styles.media}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.image} alt="" />
              <b>{item.index}</b>
              <span>{copy.demo}</span>
            </span>
            <span className={styles.cardCopy}>
              <small>{item.copy[language].category}</small>
              <strong>{item.title}</strong>
              <p>{item.copy[language].promise}</p>
              <span className={styles.deliverable}>
                <small>{copy.deliverable}</small>
                <b>{item.copy[language].deliverable}</b>
              </span>
              <em>
                {copy.open}
                <span aria-hidden="true">↗</span>
              </em>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default PortfolioFilters;
