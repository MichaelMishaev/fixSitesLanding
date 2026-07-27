import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);

async function source(path) {
  return readFile(new URL(path, root), "utf8");
}

test("supports professional Hebrew and English with synchronized RTL and LTR", async () => {
  const [page, layout, i18n, styles, nextConfig, pagesWorkflow, intake] = await Promise.all([
    source("app/page.tsx"),
    source("app/layout.tsx"),
    source("app/i18n.tsx"),
    source("app/globals.css"),
    source("next.config.ts"),
    source(".github/workflows/pages.yml"),
    source("features/intake/ProjectIntake.tsx"),
  ]);

  assert.match(layout, /<html lang="he" dir="rtl">/);
  assert.match(layout, /<LanguageProvider initialLanguage="he">/);
  assert.match(i18n, /Michael \| Wix & landing page repair/);
  assert.match(layout, /fixsites\.maple-group\.info/);
  assert.match(layout, /summary_large_image/);
  assert.match(layout, /\/og\.png/);
  assert.match(page, /<ProjectIntake language=\{language\} \/>/);
  assert.match(page, /בחרו בעיה/);
  assert.match(page, /עסק רשום ומדווח/);
  assert.match(page, /חשבונית/);
  assert.match(page, /972555030746/);
  assert.match(intake, /972555030746/);
  assert.match(intake, /345287biz@gmail\.com/);
  assert.match(page, /<LanguageSwitcher \/>/);
  assert.match(i18n, /role="group" aria-label={label}/);
  assert.match(i18n, /aria-pressed={language === "he"}/);
  assert.match(i18n, /aria-pressed={language === "en"}/);
  assert.match(page, /תיקון אתרי Wix · שיפור דפי נחיתה/);
  assert.match(page, /Wix במיקוד · וגם WordPress · Webflow · Shopify/);
  assert.match(page, /Improve the path to enquiry/);
  assert.match(intake, /The page looks outdated/);
  assert.match(i18n, /Receive a written scope and fixed price/);
  assert.doesNotMatch(i18n, /can work much harder|unapproved price additions/);
  assert.match(i18n, /UX demonstration only/);
  assert.match(i18n, /site-language/);
  assert.match(i18n, /document\.documentElement\.dir/);
  assert.match(nextConfig, /output: "export"/);
  assert.match(nextConfig, /trailingSlash: true/);
  assert.match(pagesWorkflow, /actions\/deploy-pages@v4/);
  assert.match(pagesWorkflow, /npm run build:pages/);
  assert.match(styles, /\.language-switcher-indicator/);
  assert.match(styles, /html\[dir="ltr"\] \.hero-copy/);
  assert.match(styles, /prefers-reduced-motion/);
});

test("includes the interactive proof and low-risk trust path", async () => {
  const [page, styles] = await Promise.all([
    source("app/page.tsx"),
    source("app/globals.css"),
  ]);

  assert.match(page, /role="tablist"/);
  assert.match(page, /id="examples"/);
  assert.match(page, /className="repair-lab"/);
  assert.match(page, /className="repair-scenarios"/);
  assert.match(page, /id="repair-lab-preview"/);
  assert.match(page, /אתר Wix מיושן/);
  assert.match(page, /דף נחיתה לא ברור/);
  assert.match(page, /טופס מובייל מסורבל/);
  assert.match(page, /data-mode=\{demoMode\}/);
  assert.match(page, /setDemoMode\("after"\)/);
  assert.match(page, /aria-pressed=\{demoMode === "after"\}/);
  assert.match(page, /repair-grid-loop\.mp4/);
  assert.match(page, /className="repair-score"/);
  assert.match(page, /example\.id === "template"[\s\S]*repair-media-layout/);
  assert.match(page, /example\.id === "language"[\s\S]*repair-media-message/);
  assert.match(page, /example\.id === "mobile"[\s\S]*repair-media-mobile/);
  assert.match(styles, /\.repair-scenarios \{[\s\S]*grid-template-columns: 1fr; gap: 7px; overflow: visible/);
  assert.doesNotMatch(page, /className="repair-preview-visual"/);
  assert.match(page, /aria-controls="repair-lab-preview comparison-demo"/);
  assert.match(page, /tabIndex=\{activeExample === index \? 0 : -1\}/);
  assert.match(page, /onKeyDown=/);
  assert.match(page, /type="range"/);
  assert.match(page, /step="1"/);
  assert.match(page, /onInput=/);
  assert.match(page, /onPointerMove=\{handleComparisonPointerMove\}/);
  assert.match(page, /onPointerDown=\{handleComparisonPointerDown\}/);
  assert.match(page, /aria-label={t\("השוואה בין האתר לפני ואחרי"\)\}/);
  assert.match(page, /aria-valuetext=/);
  assert.match(page, /<details>/);
  assert.match(page, /לא צריך סיסמה/);
  assert.match(page, /גישה מוגבלת/);
  assert.match(page, /אינה מוצגת כעבודת לקוח/);
  assert.match(page, /className="scroll-film"/);
  assert.match(page, /const SHOW_PROCESS_FILM = false/);
  assert.match(page, /\{SHOW_PROCESS_FILM && <ScrollFilm/);
  assert.match(page, /const SHOW_DECORATIVE_SCAN = false/);
  assert.match(page, /\{SHOW_DECORATIVE_SCAN && <LiveSiteScan/);
  assert.match(page, /requestAnimationFrame/);
  assert.match(page, /passive: true/);
  assert.match(page, /<video/);
  assert.match(page, /studio-loop\.optimized\.mp4/);
  assert.match(page, /muted/);
  assert.match(page, /loop/);
  assert.match(page, /playsInline/);
  assert.match(page, /preload="metadata"/);
  assert.match(page, /IntersectionObserver/);
  assert.match(page, /prefers-reduced-motion/);
  assert.match(page, /בודקים את מה שהלקוח רואה/);
  assert.match(page, /מוסרים הוכחה לפני ואחרי/);
  assert.match(page, /<ProjectIntake language=\{language\} \/>/);
  assert.match(page, /className="footer-nav"/);
  assert.match(page, /<QuickDiagnostic onVisibilityChange=/);
  assert.match(page, /<ScopeMatcher \/>/);
  assert.match(page, /data-testid="diagnostic-result"/);
  assert.match(page, /data-testid="scope-panel"/);
  assert.match(page, /לא שולחת שום מידע/);
  assert.match(page, /role="tabpanel"/);
  assert.match(page, /widget-audit-loop\.optimized\.mp4/);
});

test("renders two distinct full-page designs with an aligned accessible reveal", async () => {
  const [page, styles] = await Promise.all([
    source("app/page.tsx"),
    source("app/globals.css"),
  ]);

  assert.match(page, /data-testid="comparison-before"/);
  assert.match(page, /data-testid="comparison-after"/);
  assert.match(page, /className="before-site"/);
  assert.match(page, /className="after-site"/);
  assert.match(page, /WELCOME TO OUR WEBSITE/);
  assert.match(page, /אירוח יפה מתחיל/);
  assert.match(page, /before-hero[\s\S]*hero-studio\.webp/);
  assert.match(page, /after-hero[\s\S]*portfolio-board\.webp/);
  assert.match(styles, /\.stage-after\s*\{[\s\S]*clip-path: inset\(0 calc\(100% - var\(--reveal\)\) 0 0\)/);
  assert.match(styles, /\.drag-line\s*\{[\s\S]*left: clamp\(27px, var\(--reveal\), calc\(100% - 27px\)\)/);
  assert.match(styles, /touch-action: pan-y pinch-zoom/);
  assert.match(styles, /\.comparison-stage:has\(\.reveal-range:focus-visible\) \.drag-line span/);
});

test("ships optimized OpenAI images, a lightweight Higgsfield loop, and a reduced-motion poster", async () => {
  const assets = [
    "public/media/hero-studio.webp",
    "public/media/portfolio-board.webp",
    "public/media/studio-loop.optimized.mp4",
    "public/media/widget-audit-loop.optimized.mp4",
    "public/media/widget-audit-poster.webp",
    "public/media/scroll-frames/frame-01.webp",
    "public/og.png",
    "public/media/fixsites-landing-repair-hero.jpg",
    "public/media/repair-grid-loop.mp4",
  ];

  const sizes = await Promise.all(assets.map((path) => stat(new URL(path, root))));
  for (const item of sizes.slice(0, 4)) assert.ok(item.size > 50_000);
  assert.ok(sizes[0].size < 300_000);
  assert.ok(sizes[1].size < 300_000);
  assert.ok(sizes[2].size < 1_500_000);
  assert.ok(sizes[3].size < 1_500_000);
  assert.ok(sizes[4].size > 8_000 && sizes[4].size < 100_000);
  assert.ok(sizes[5].size > 8_000 && sizes[5].size < 40_000);
  assert.ok(sizes[6].size > 100_000 && sizes[6].size < 2_000_000);
  assert.ok(sizes[7].size > 40_000 && sizes[7].size < 100_000);
  assert.ok(sizes[8].size > 500_000 && sizes[8].size < 2_500_000);
});

test("keeps the first three clearly disclosed, distinct interactive portfolio concept routes", async () => {
  const [dental, restaurant, architecture, explorers, styles] = await Promise.all([
    source("app/portfolio/dental/page.tsx"),
    source("app/portfolio/restaurant/page.tsx"),
    source("app/portfolio/architecture/page.tsx"),
    source("app/portfolio/ConceptExplorers.tsx"),
    source("app/portfolio/showcase.css"),
  ]);

  for (const page of [dental, restaurant, architecture]) {
    assert.match(page, /המחשה לתיק עבודות, לא אתר לקוח/);
    assert.match(page, /<h1>/);
    assert.match(page, /href="\/#contact"/);
    assert.match(page, /className="concept-progress"/);
    assert.match(page, /<ConceptJourneyNav/);
    assert.match(page, /<LanguageSwitcher \/>/);
    assert.match(page, /dir={direction}/);
  }

  assert.match(dental, /portfolio-dental-consultation\.webp/);
  for (const page of [restaurant, architecture]) {
    assert.match(page, /autoPlay muted loop playsInline preload="metadata" poster="\/media\/portfolio-[^"]+-poster\.webp" aria-hidden="true"/);
  }
  assert.match(dental, /קובעים בדיקת התאמה/);
  assert.match(dental, /id="first-visit"/);
  assert.match(dental, /id="answers"/);
  assert.match(dental, /<DentalPathfinder \/>/);
  assert.match(dental, /<DentalBookingDemo \/>/);
  assert.match(restaurant, /portfolio-restaurant\.mp4/);
  assert.match(restaurant, /<RestaurantMenuExplorer \/>/);
  assert.match(restaurant, /<RestaurantReservationDemo \/>/);
  assert.match(restaurant, /שומרים שולחן/);
  assert.match(restaurant, /id="experience"/);
  assert.match(restaurant, /id="visit"/);
  assert.match(architecture, /portfolio-architecture\.mp4/);
  assert.match(architecture, /<ArchitectureProjectExplorer \/>/);
  assert.match(architecture, /<ArchitectureInquiryDemo \/>/);
  assert.match(architecture, /מתאמים שיחת פרויקט/);
  assert.match(architecture, /id="case-study"/);
  assert.match(architecture, /id="process"/);
  assert.match(explorers, /restaurant-tomato\.webp/);
  assert.match(explorers, /restaurant-fish\.webp/);
  assert.match(explorers, /restaurant-dessert\.webp/);
  assert.match(explorers, /architecture-house\.webp/);
  assert.match(explorers, /architecture-hotel\.webp/);
  assert.match(explorers, /architecture-studio\.webp/);
  assert.match(explorers, /restaurant-tomato-motion\.mp4/);
  assert.match(explorers, /architecture-house-motion\.mp4/);
  assert.match(explorers, /role="tablist" aria-label={t\("בחירת מטרת הפגישה"\)\}/);
  assert.match(explorers, /role="tablist" aria-label={t\("בחירת רגע בארוחה"\)\}/);
  assert.match(explorers, /role="tablist" aria-label={t\("בחירת פרויקט אדריכלי"\)\}/);
  assert.match(explorers, /RESERVATION FLOW \/ LIVE DEMO/);
  assert.match(explorers, /PROJECT INQUIRY \/ START HERE/);
  assert.match(explorers, /aria-current=\{active === item\.href \? "location" : undefined\}/);
  assert.match(explorers, /name="dental-visit"/);
  assert.match(explorers, /name="restaurant-party"/);
  assert.match(explorers, /name="architecture-type"/);
  assert.match(explorers, /הדגמת UX בלבד · לא נקבע תור ולא נאספים פרטים/);
  assert.match(explorers, /הדגמת UX בלבד · לא נשלחת הזמנה ולא נשמרים פרטים/);
  assert.match(explorers, /הדגמת UX בלבד · לא נשלחת פנייה ולא נשמרים פרטים/);
  assert.match(explorers, /role="status"/);
  assert.match(styles, /\.dental-page/);
  assert.match(styles, /\.restaurant-page/);
  assert.match(styles, /\.architecture-page/);
  assert.match(styles, /\.concept-journey-nav/);
  assert.match(styles, /animation-timeline: scroll/);
  assert.match(styles, /@media \(prefers-reduced-motion: reduce\)/);
  assert.match(styles, /grid-template-columns:repeat\(4,minmax\(0,1fr\)\)/);
});

test("adds a filterable portfolio index and three new interactive concept routes", async () => {
  const [index, catalog, filters, expansion, wellness, skincare, advisory, styles, filterStyles, programmaticStyles] = await Promise.all([
    source("app/portfolio/PortfolioIndex.tsx"),
    source("features/portfolio/portfolio.data.ts"),
    source("app/features/portfolio/filters/PortfolioFilters.tsx"),
    source("app/portfolio/ExpansionConcepts.tsx"),
    source("app/portfolio/wellness/page.tsx"),
    source("app/portfolio/skincare/page.tsx"),
    source("app/portfolio/advisory/page.tsx"),
    source("app/portfolio/expansion.css"),
    source("app/features/portfolio/filters/PortfolioFilters.module.css"),
    source("features/portfolio/programmatic-pages/programmatic-pages.module.css"),
  ]);

  assert.match(index, /<PortfolioFilters \/>/);
  assert.match(filters, /aria-live="polite"/);
  assert.match(index, /portfolio-index-start/);
  assert.doesNotMatch(index, /GoalProjectFinder/);
  assert.match(filters, /role="tablist"/);
  assert.match(filters, /aria-selected=\{selected\}/);
  assert.match(filters, /role="tabpanel"/);
  assert.match(filters, /initialCategory = "featured"/);
  assert.match(filters, /"architecture", "restaurant", "skincare", "saas", "marketplace", "mobile-app"/);
  assert.match(filters, /data-single=\{filteredItems\.length === 1\}/);
  assert.match(index, /portfolio-index-loop-v2\.mp4/);
  assert.match(index, /portfolio-index-loop-v2-poster\.webp/);
  assert.match(index, /prefers-reduced-motion: reduce/);
  assert.match(filters, /href=\{`\/portfolio\/\$\{item\.id\}`\}/);
  assert.match(filterStyles, /\.tabs button:last-child \{ grid-column: 1 \/ -1; \}/);
  assert.match(styles, /\.expansion-demo-progress\{grid-template-columns:repeat\(3,minmax\(0,1fr\)\);overflow:visible\}/);
  assert.match(styles, /\.skin-builder \.expansion-choice-tabs\{grid-template-columns:1fr;gap:8px\}/);
  assert.match(programmaticStyles, /\.marketVisual section \{ overflow-x: visible; grid-template-columns: 1fr;/);
  for (const route of ["dental", "restaurant", "architecture", "wellness", "skincare", "advisory"]) {
    assert.match(catalog, new RegExp(`id: "${route}"`));
  }
  assert.match(catalog, /portfolio-wellness\.webp/);
  assert.match(catalog, /portfolio-skincare\.webp/);
  assert.match(catalog, /portfolio-advisory\.webp/);
  assert.match(expansion, /Concept page · portfolio demonstration, not a client website/);
  assert.match(expansion, /<WellnessFinder \/>/);
  assert.match(expansion, /<RoutineBuilder \/>/);
  assert.match(expansion, /<AdvisoryPlanner \/>/);
  assert.match(expansion, /<ExperienceProgress/);
  assert.match(expansion, /<DemoConfirmation/);
  assert.match(expansion, /DEMO \/ COMPLETE/);
  assert.match(expansion, /disabled=\{reserved\}/);
  assert.match(expansion, /disabled=\{added\}/);
  assert.match(expansion, /disabled=\{ready\}/);
  assert.match(expansion, /nextHref="\/portfolio\/skincare"/);
  assert.match(expansion, /nextHref="\/portfolio\/advisory"/);
  assert.match(expansion, /nextHref="\/portfolio\/dental"/);
  assert.match(expansion, /href="\/portfolio"/);
  assert.match(expansion, /role="tabpanel"/);
  assert.match(expansion, /UX demonstration only/);
  assert.match(expansion, /no class is booked and no details are collected/);
  assert.match(expansion, /no purchase is made/);
  assert.match(expansion, /nothing is sent or stored/);
  assert.match(wellness, /WellnessConceptPage/);
  assert.match(skincare, /SkincareConceptPage/);
  assert.match(advisory, /AdvisoryConceptPage/);
  assert.match(styles, /\.portfolio-index-grid/);
  assert.match(styles, /\.wellness-finder/);
  assert.match(styles, /\.skin-builder/);
  assert.match(styles, /\.advisory-planner/);
  assert.match(styles, /\.expansion-demo-progress/);
  assert.match(styles, /\.expansion-demo-confirmation/);
  assert.match(styles, /\.expansion-footer-actions/);
  assert.match(styles, /scroll-margin-top:112px/);
  assert.match(styles, /@media\(max-width:720px\)/);
  assert.match(styles, /prefers-reduced-motion/);
});

test("ships optimized hero imagery for the three new portfolio concepts", async () => {
  const assets = [
    "public/media/portfolio-wellness.webp",
    "public/media/portfolio-skincare.webp",
    "public/media/portfolio-advisory.webp",
  ];

  const sizes = await Promise.all(assets.map((path) => stat(new URL(path, root))));
  for (const item of sizes) {
    assert.ok(item.size > 60_000);
    assert.ok(item.size < 250_000);
  }
});

test("ships purpose-fit generated photography for dental reassurance and fashion fit", async () => {
  const [dental, fashion, dentalPhoto, fashionPhoto] = await Promise.all([
    source("app/portfolio/dental/page.tsx"),
    source("app/portfolio/AdditionalConcepts.tsx"),
    stat(new URL("public/media/portfolio-dental-consultation.webp", root)),
    stat(new URL("public/media/portfolio-fashion-on-body.webp", root)),
  ]);

  assert.match(dental, /portfolio-dental-consultation\.webp/);
  assert.match(fashion, /portfolio-fashion-on-body\.webp/);
  for (const item of [dentalPhoto, fashionPhoto]) {
    assert.ok(item.size > 60_000);
    assert.ok(item.size < 180_000);
  }
});

test("ships the lightweight Higgsfield motion study used by the portfolio index", async () => {
  const [video, poster] = await Promise.all([
    stat(new URL("public/media/portfolio-index-loop-v2.mp4", root)),
    stat(new URL("public/media/portfolio-index-loop-v2-poster.webp", root)),
  ]);
  assert.ok(video.size > 150_000 && video.size < 500_000);
  assert.ok(poster.size > 3_000 && poster.size < 30_000);
});

test("removes portfolio access from acquisition while retaining the archived concept source", async () => {
  const [landing, portfolioLayout, index, catalog, additional, hotel, fashion, realEstate, styles, programmatic] = await Promise.all([
    source("app/page.tsx"),
    source("app/portfolio/layout.tsx"),
    source("app/portfolio/PortfolioIndex.tsx"),
    source("features/portfolio/portfolio.data.ts"),
    source("app/portfolio/AdditionalConcepts.tsx"),
    source("app/portfolio/hotel/page.tsx"),
    source("app/portfolio/fashion/page.tsx"),
    source("app/portfolio/real-estate/page.tsx"),
    source("app/portfolio/expansion.css"),
    source("features/portfolio/programmatic-pages/ProgrammaticConceptPage.tsx"),
  ]);

  assert.doesNotMatch(landing, /portfolioCatalog|PortfolioConcepts|SHOW_PORTFOLIO/);
  assert.doesNotMatch(landing, /href=["{`]\/portfolio/);
  assert.match(landing, /id="examples"/);
  assert.match(landing, /className="repair-lab"/);
  assert.match(portfolioLayout, /notFound\(\)/);
  assert.match(portfolioLayout, /index: false/);
  assert.match(portfolioLayout, /follow: false/);
  assert.match(index, /projectCount = portfolioCatalog\.length/);
  assert.match(index, /PortfolioFilters/);
  assert.match(index, /portfolio-index-cta/);
  assert.doesNotMatch(index, /GoalProjectFinder/);
  assert.doesNotMatch(index, /CapabilityMatrix/);
  assert.doesNotMatch(index, /ExperienceLab/);
  assert.doesNotMatch(index, /ProjectIntake/);
  for (const route of ["hotel", "fashion", "real-estate", "saas", "education", "event", "local-service", "nonprofit", "b2b", "marketplace", "mobile-app"]) {
    assert.match(catalog, new RegExp(`id: "${route}"`));
  }
  assert.match(catalog, /portfolio-hotel\.webp/);
  assert.match(catalog, /portfolio-fashion\.webp/);
  assert.match(catalog, /portfolio-real-estate\.webp/);
  assert.match(additional, /<HotelStayFinder \/>/);
  assert.match(additional, /<FashionEdit \/>/);
  assert.match(additional, /<HomeMatcher \/>/);
  assert.match(additional, /<ExperienceProgress/);
  assert.match(additional, /<DemoConfirmation/);
  assert.match(additional, /UX demonstration only/);
  assert.match(additional, /no booking or payment is made/);
  assert.match(additional, /no purchase is made and size is not stored/);
  assert.match(additional, /no request is sent and no details are collected/);
  assert.match(additional, /portfolio-hotel-motion\.mp4/);
  assert.match(additional, /portfolio-fashion-motion\.mp4/);
  assert.match(additional, /portfolio-real-estate-motion\.mp4/);
  assert.match(additional, /prefers-reduced-motion: reduce/);
  assert.match(hotel, /HotelConceptPage/);
  assert.match(fashion, /FashionConceptPage/);
  assert.match(realEstate, /RealEstateConceptPage/);
  assert.match(styles, /\.hotel-finder/);
  assert.match(styles, /\.fashion-edit/);
  assert.match(styles, /\.home-matcher/);
  assert.match(programmatic, /ProductVisual/);
  assert.match(programmatic, /runDemo/);
  assert.match(programmatic, /no information is stored or sent/);
});

test("ships optimized imagery for the three additional portfolio concepts", async () => {
  const assets = [
    "public/media/portfolio-hotel.webp",
    "public/media/portfolio-fashion.webp",
    "public/media/portfolio-real-estate.webp",
  ];
  const sizes = await Promise.all(assets.map((path) => stat(new URL(path, root))));
  for (const item of sizes) {
    assert.ok(item.size > 50_000);
    assert.ok(item.size < 250_000);
  }
});

test("ships distinct optimized imagery and routes for the eight programmatic portfolio concepts", async () => {
  const routes = ["saas", "education", "event", "local-service", "nonprofit", "b2b", "marketplace", "mobile-app"];
  const assets = routes.map((route) => `public/media/portfolio-${route}.webp`);
  const sizes = await Promise.all(assets.map((path) => stat(new URL(path, root))));
  for (const item of sizes) {
    assert.ok(item.size > 30_000);
    assert.ok(item.size < 250_000);
  }
  for (const route of routes) {
    const page = await source(`app/portfolio/${route}/page.tsx`);
    assert.match(page, /ProgrammaticConceptPage/);
  }
});

test("keeps project intake private until the final explicit action", async () => {
  const intake = await source("features/intake/ProjectIntake.tsx");
  assert.match(intake, /setReady\(true\)/);
  assert.match(intake, /disabled=\{!canPrepare\}/);
  assert.match(intake, /required=\{question\.id === "url"\}/);
  assert.match(intake, /ready \? `https:\/\/wa\.me/);
  assert.match(intake, /Nothing is sent at this stage/);
  assert.match(intake, /https:\/\/fixsites\.maple-group\.info\//);
  assert.doesNotMatch(intake, /michael-wix-fix\.michaelmishaev\.chatgpt\.site/);
});

test("ships lightweight Higgsfield motion only for the three additional portfolio concepts", async () => {
  const assets = [
    "public/media/portfolio-hotel-motion.mp4",
    "public/media/portfolio-fashion-motion.mp4",
    "public/media/portfolio-real-estate-motion.mp4",
  ];
  const sizes = await Promise.all(assets.map((path) => stat(new URL(path, root))));
  for (const item of sizes) {
    assert.ok(item.size > 100_000);
    assert.ok(item.size < 500_000);
  }
});

test("gives all 17 portfolio concepts a purpose-specific three-part story", async () => {
  const [experience, styles, dental, restaurant, architecture, expansion, additional, programmatic, layout] = await Promise.all([
    source("app/portfolio/PortfolioExperienceLayer.tsx"),
    source("app/portfolio/experience-layer.css"),
    source("app/portfolio/dental/page.tsx"),
    source("app/portfolio/restaurant/page.tsx"),
    source("app/portfolio/architecture/page.tsx"),
    source("app/portfolio/ExpansionConcepts.tsx"),
    source("app/portfolio/AdditionalConcepts.tsx"),
    source("features/portfolio/programmatic-pages/ProgrammaticConceptPage.tsx"),
    source("app/portfolio/layout.tsx"),
  ]);

  const projectIds = [
    "dental", "restaurant", "architecture", "wellness", "skincare", "advisory", "hotel", "fashion", "real-estate",
    "saas", "education", "event", "local-service", "nonprofit", "b2b", "marketplace", "mobile-app",
  ];
  for (const id of projectIds) {
    assert.match(experience, new RegExp(`${id.replace("-", "\\-")}:|projectId="${id}"|"${id}":`));
    assert.match(`${dental}${restaurant}${architecture}${expansion}${additional}${programmatic}`, new RegExp(`projectId=(?:\\{projectId\\}|"${id}")`));
  }
  assert.equal((experience.match(/chapters: \[/g) ?? []).length, projectIds.length);
  assert.match(experience, /role="tablist"/);
  assert.match(experience, /role="tabpanel"/);
  assert.match(experience, /aria-selected=\{active === index\}/);
  assert.match(experience, /relatedProjects\.map/);
  assert.match(experience, /filter\(\(item\) => item\.id !== projectId && item\.group === project\.group\)/);
  assert.match(experience, /href=\{`\/portfolio\/\$\{item\.id\}`\}/);
  assert.match(experience, /portfolio-case-proof/);
  assert.match(experience, /Build a journey like this/);
  assert.match(experience, /anchor: "#classes"/);
  assert.match(experience, /anchor: "#fit"/);
  assert.match(experience, /motionByProject/);
  assert.doesNotMatch(experience, /portfolio-(?:wellness|skincare|advisory)-motion\.mp4/);
  assert.match(experience, /className=\{motionByProject\[projectId\] \? "" : "is-primary"\}/);
  assert.match(programmatic, /interactionLabels\[projectId\]\[language\]/);
  assert.match(programmatic, /role="radiogroup"/);
  assert.match(programmatic, /DecisionContext/);
  assert.match(programmatic, /Restore connection and sync/);
  assert.match(programmatic, /showProjectDeck=\{false\}/);
  assert.match(styles, /\.portfolio-experience-stage/);
  for (const id of ["saas", "education", "event", "local-service", "nonprofit", "b2b", "marketplace", "mobile-app"]) {
    assert.match(styles, new RegExp(`\\.portfolio-experience-project--${id}`));
  }
  assert.match(styles, /\.portfolio-project-deck nav/);
  assert.match(styles, /prefers-reduced-motion: reduce/);
  assert.match(styles, /@media \(max-width: 600px\)/);
  assert.match(layout, /experience-layer\.css/);
  assert.doesNotMatch(`${dental}${restaurant}${architecture}`, /<Link href="\/">\{t\("חזרה לתיק העבודות"\)\}/);
});

test("ships clear, optimized project imagery for restaurant and architecture explorers", async () => {
  const assets = [
    "public/media/restaurant-tomato.webp",
    "public/media/restaurant-fish.webp",
    "public/media/restaurant-dessert.webp",
    "public/media/architecture-house.webp",
    "public/media/architecture-hotel.webp",
    "public/media/architecture-studio.webp",
  ];

  const sizes = await Promise.all(assets.map((path) => stat(new URL(path, root))));
  for (const item of sizes) {
    assert.ok(item.size > 50_000);
    assert.ok(item.size < 400_000);
  }
});

test("ships a dedicated Higgsfield motion asset for every portfolio concept", async () => {
  const assets = [
    "public/media/portfolio-dental.mp4",
    "public/media/portfolio-restaurant.mp4",
    "public/media/portfolio-architecture.mp4",
  ];

  const sizes = await Promise.all(assets.map((path) => stat(new URL(path, root))));
  for (const item of sizes) {
    assert.ok(item.size > 500_000);
    assert.ok(item.size < 4_000_000);
  }
});

test("keeps a crisp fallback poster for every portfolio motion concept", async () => {
  const assets = [
    "public/media/portfolio-dental-poster.webp",
    "public/media/portfolio-restaurant-poster.webp",
    "public/media/portfolio-architecture-poster.webp",
  ];

  const sizes = await Promise.all(assets.map((path) => stat(new URL(path, root))));
  for (const item of sizes) {
    assert.ok(item.size > 15_000);
    assert.ok(item.size < 100_000);
  }
});

test("ships optimized Higgsfield micro-motion for the interactive project explorers", async () => {
  const assets = [
    "public/media/restaurant-tomato-motion.mp4",
    "public/media/architecture-house-motion.mp4",
  ];

  const sizes = await Promise.all(assets.map((path) => stat(new URL(path, root))));
  for (const item of sizes) {
    assert.ok(item.size > 500_000);
    assert.ok(item.size < 1_500_000);
  }
});
