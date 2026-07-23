"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { ProjectIntake } from "../../features/intake/ProjectIntake";
import { ExperienceLab } from "../features/portfolio/comparison";
import { PortfolioFilters } from "../features/portfolio/filters";
import { GoalProjectFinder } from "../features/portfolio/goal-finder";
import { CapabilityMatrix } from "../features/portfolio/services";
import { LanguageSwitcher, useLanguage } from "../i18n";
import { portfolioCatalog } from "./portfolioCatalog";

export default function PortfolioIndex() {
  const { language, direction } = useLanguage();
  const motionRef = useRef<HTMLVideoElement>(null);
  const projectCount = portfolioCatalog.length;
  const text = language === "he"
    ? {
        kicker: `תיק עבודות · ${projectCount} דפי קונספט`,
        title: "לא עוד עיצוב יפה.",
        titleAccent: "מסלול שמוביל להחלטה.",
        intro: "אתרים, מערכות, אפליקציות, אוטומציות וכלים חכמים — כל עמוד מציג מוצר אחר שאפשר לפתוח, לנסות ולהבין.",
        back: "חזרה לעמוד הראשי",
        contact: "רוצים חוויה כזאת?",
        start: "התחילו לפי המטרה",
        startHint: `${projectCount} מסלולים אינטראקטיביים, מאתר ועד מערכת מלאה`,
      }
    : {
        kicker: `Portfolio · ${projectCount} concept pages`,
        title: "Not just a beautiful page.",
        titleAccent: "A journey that helps people decide.",
        intro: "Websites, systems, apps, automations and smart tools—each page presents a different product you can open, try and understand.",
        back: "Back to the main page",
        contact: "Want an experience like this?",
        start: "Start with your goal",
        startHint: `${projectCount} interactive journeys, from website to full product`,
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

  return (
    <main className="portfolio-index-page" dir={direction}>
      <header className="portfolio-index-nav">
        <Link className="portfolio-index-brand" href="/">
          <span>{language === "he" ? "מ" : "M"}</span>
          <strong>MICHAEL / DIGITAL CRAFT</strong>
        </Link>
        <div>
          <LanguageSwitcher />
          <Link href="/">{text.back}</Link>
          <Link className="portfolio-index-contact" href="#portfolio-intake">{text.contact}</Link>
        </div>
      </header>

      <section className="portfolio-index-hero" aria-labelledby="portfolio-index-title">
        <p>{text.kicker}</p>
        <h1 id="portfolio-index-title">{text.title}<br /><em>{text.titleAccent}</em></h1>
        <div className="portfolio-index-intro">
          <span>07 / 2026</span>
          <p>{text.intro}</p>
          <a className="portfolio-index-start" href="#project-finder">
            <b>01</b>
            <span><strong>{text.start}</strong><small>{text.startHint}</small></span>
            <i aria-hidden="true">↓</i>
          </a>
          <div className="portfolio-index-motion">
            <video ref={motionRef} autoPlay muted loop playsInline preload="metadata" poster="/media/portfolio-index-loop-v2-poster.webp" aria-hidden="true">
              <source src="/media/portfolio-index-loop-v2.mp4" type="video/mp4" />
            </video>
            <small>HIGGSFIELD / INTERFACE STUDY</small>
          </div>
        </div>
      </section>

      <div id="project-finder"><GoalProjectFinder contactHref="#portfolio-intake" /></div>
      <PortfolioFilters />
      <CapabilityMatrix contactHref="#portfolio-intake" />
      <ExperienceLab contactHref="#portfolio-intake" />
      <ProjectIntake language={language} compact id="portfolio-intake" />
    </main>
  );
}
