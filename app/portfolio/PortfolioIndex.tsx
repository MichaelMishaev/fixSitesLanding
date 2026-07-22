"use client";
/* eslint-disable @next/next/no-img-element */

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { LanguageSwitcher, useLanguage } from "../i18n";
import { portfolioCatalog, type PortfolioGroup } from "./portfolioCatalog";

type Filter = "all" | PortfolioGroup;

const filters: { id: Filter; he: string; en: string }[] = [
  { id: "all", he: "הכול", en: "All" },
  { id: "services", he: "שירותים", en: "Services" },
  { id: "experience", he: "אירוח ותנועה", en: "Experience" },
  { id: "commerce", he: "מסחר", en: "Commerce" },
];

export default function PortfolioIndex() {
  const { language, direction } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<Filter>("all");
  const motionRef = useRef<HTMLVideoElement>(null);
  const visibleItems = activeFilter === "all" ? portfolioCatalog : portfolioCatalog.filter((item) => item.group === activeFilter);
  const activeFilterLabel = filters.find((filter) => filter.id === activeFilter)?.[language] ?? filters[0][language];
  const text = language === "he" ? {
    kicker: "תיק עבודות · תשעה דפי קונספט",
    title: "לא עוד עיצוב יפה.",
    titleAccent: "מסלול שמוביל להחלטה.",
    intro: "כל עמוד מתחיל בשאלה אחרת של הלקוח וממשיך לחוויה פעילה שאפשר לנסות. אלו עבודות קונספט לתיק העבודות, לא אתרי לקוחות.",
    back: "חזרה לעמוד הראשי",
    contact: "רוצים חוויה כזאת?",
    filter: "סינון דפי קונספט",
    open: "פתיחת הדף האינטראקטיבי",
    interaction: "מה אפשר לנסות",
    start: "התחילו לבחור",
    startHint: "תשעה מסלולים אינטראקטיביים, לפי סוג העסק",
    results: "עבודות מוצגות",
    viewing: "מציגים עכשיו",
    ctaTitle: "יש לכם אתר קיים שצריך לעבוד מדויק יותר?",
    ctaBody: "שלחו קישור. אבדוק את המסלול הציבורי ואחזיר הצעה ממוקדת לפני כל שינוי.",
    cta: "שלחו אתר לבדיקה",
    trust: ["בדיקה של האתר הציבורי בלבד", "ללא סיסמה", "היקף ומחיר לפני כל שינוי"],
  } : {
    kicker: "Portfolio · nine concept pages",
    title: "Not just a beautiful page.",
    titleAccent: "A journey that helps people decide.",
    intro: "Each page starts with a different customer question and turns it into a working experience you can try. These are portfolio concepts, not client websites.",
    back: "Back to the main page",
    contact: "Want an experience like this?",
    filter: "Filter concept pages",
    open: "Open the interactive page",
    interaction: "What you can try",
    start: "Start exploring",
    startHint: "Nine interactive journeys, organized by business type",
    results: "projects shown",
    viewing: "Now viewing",
    ctaTitle: "Does your existing website need a more precise customer journey?",
    ctaBody: "Send the link. I’ll review the public journey and return a focused scope before anything changes.",
    cta: "Request a site review",
    trust: ["Public website review only", "No password required", "Scope and price before changes"],
  };

  useEffect(() => {
    const video = motionRef.current;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!video) return;
    const syncMotion = () => {
      if (reducedMotion.matches) video.pause();
      else void video.play().catch(() => undefined);
    };
    syncMotion();
    reducedMotion.addEventListener("change", syncMotion);
    return () => reducedMotion.removeEventListener("change", syncMotion);
  }, []);

  const handleFilterKey = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const forward = language === "he" ? "ArrowLeft" : "ArrowRight";
    const backward = language === "he" ? "ArrowRight" : "ArrowLeft";
    let next = index;
    if (event.key === forward) next = (index + 1) % filters.length;
    else if (event.key === backward) next = (index - 1 + filters.length) % filters.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = filters.length - 1;
    else return;
    event.preventDefault();
    setActiveFilter(filters[next].id);
    document.getElementById(`portfolio-filter-${filters[next].id}`)?.focus();
  };

  return (
    <main className="portfolio-index-page" dir={direction}>
      <header className="portfolio-index-nav">
        <Link className="portfolio-index-brand" href="/"><span>{language === "he" ? "מ" : "M"}</span><strong>MICHAEL / DIGITAL CRAFT</strong></Link>
        <div><LanguageSwitcher /><Link href="/">{text.back}</Link><Link className="portfolio-index-contact" href="/#contact">{text.contact}</Link></div>
      </header>

      <section className="portfolio-index-hero" aria-labelledby="portfolio-index-title">
        <p>{text.kicker}</p>
        <h1 id="portfolio-index-title">{text.title}<br /><em>{text.titleAccent}</em></h1>
        <div className="portfolio-index-intro"><span>06 / 2026</span><p>{text.intro}</p><a className="portfolio-index-start" href="#portfolio-index-work"><b>01</b><span><strong>{text.start}</strong><small>{text.startHint}</small></span><i aria-hidden="true">↓</i></a><div className="portfolio-index-motion"><video ref={motionRef} autoPlay muted loop playsInline preload="metadata" poster="/media/portfolio-index-loop-v2-poster.webp" aria-hidden="true"><source src="/media/portfolio-index-loop-v2.mp4" type="video/mp4" /></video><small>HIGGSFIELD / INTERFACE STUDY</small></div></div>
      </section>

      <section className="portfolio-index-work" id="portfolio-index-work" aria-label={text.kicker}>
        <div className="portfolio-index-controls">
          <div className="portfolio-index-workbar">
            <div><span>{text.viewing}</span><strong>{activeFilterLabel}</strong></div>
            <p aria-live="polite"><b>{String(visibleItems.length).padStart(2, "0")}</b> {text.results}</p>
          </div>
          <div className="portfolio-index-filters" role="tablist" aria-label={text.filter}>
            {filters.map((filter, index) => (
              <button
                id={`portfolio-filter-${filter.id}`}
                type="button"
                role="tab"
                aria-selected={activeFilter === filter.id}
                aria-controls="portfolio-index-grid"
                tabIndex={activeFilter === filter.id ? 0 : -1}
                onClick={() => setActiveFilter(filter.id)}
                onKeyDown={(event) => handleFilterKey(event, index)}
                key={filter.id}
              >
                {filter[language]}
              </button>
            ))}
          </div>
        </div>

        <div className="portfolio-index-grid" id="portfolio-index-grid" role="tabpanel" aria-live="polite">
          {visibleItems.map((item) => {
            const itemCopy = item.copy[language];
            const style = { "--card-accent": item.accent } as CSSProperties;
            return (
              <Link
                className="portfolio-index-card"
                href={`/portfolio/${item.id}`}
                aria-label={`${item.title} — ${itemCopy.promise} ${text.open}`}
                style={style}
                key={item.id}
                onPointerMove={(event) => {
                  const rect = event.currentTarget.getBoundingClientRect();
                  event.currentTarget.style.setProperty("--card-x", `${event.clientX - rect.left}px`);
                  event.currentTarget.style.setProperty("--card-y", `${event.clientY - rect.top}px`);
                }}
              >
                <span className="portfolio-index-card-media"><img src={item.image} alt="" /><i>{item.index}</i></span>
                <span className="portfolio-index-card-copy">
                  <small>{itemCopy.category}</small><strong>{item.title}</strong><p>{itemCopy.promise}</p>
                  <span><b>{text.interaction}</b>{itemCopy.interaction}</span>
                  <em>{text.open}</em>
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="portfolio-index-cta">
        <span>YOUR SITE / NEXT</span><div><h2>{text.ctaTitle}</h2><p>{text.ctaBody}</p><ul>{text.trust.map((item) => <li key={item}>{item}</li>)}</ul></div><Link href="/#contact">{text.cta}</Link>
      </section>
    </main>
  );
}
