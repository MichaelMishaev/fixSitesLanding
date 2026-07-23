"use client";
/* eslint-disable @next/next/no-img-element */

import Link from "next/link";
import { useEffect, useState, type KeyboardEvent, type ReactNode } from "react";
import { LanguageSwitcher, useLanguage } from "../i18n";
import { PortfolioExperienceLayer } from "./PortfolioExperienceLayer";

type Language = "he" | "en";
type Localized = Record<Language, string>;
type Choice = { id: string; label: Localized; detail?: Localized };

function ConceptShell({
  variant,
  brand,
  nav,
  children,
}: {
  variant: string;
  brand: string;
  nav: { href: string; label: Localized }[];
  children: ReactNode;
}) {
  const { language, direction } = useLanguage();
  const notice = language === "he" ? "דף קונספט · המחשה לתיק עבודות, לא אתר לקוח" : "Concept page · portfolio demonstration, not a client website";
  return (
    <main className={`expansion-page ${variant}-page`} dir={direction}>
      <div className="concept-progress" aria-hidden="true" />
      <aside className="concept-demo-bar expansion-demo-bar" aria-label={notice}>
        <span>{notice}</span>
        <div className="concept-demo-actions"><LanguageSwitcher /><Link href="/portfolio">{language === "he" ? "כל העבודות" : "All work"}</Link><Link href="/#contact">{language === "he" ? "רוצים דף כזה?" : "Want a page like this?"}</Link></div>
      </aside>
      <header className="expansion-nav">
        <a className="expansion-brand" href="#top" aria-label={brand}>{brand}</a>
        <nav aria-label={language === "he" ? `ניווט ${brand}` : `${brand} navigation`}>
          {nav.map((item) => <a href={item.href} key={item.href}>{item.label[language]}</a>)}
        </nav>
      </header>
      {children}
    </main>
  );
}

function ChoiceTabs({
  id,
  label,
  items,
  value,
  onChange,
}: {
  id: string;
  label: string;
  items: Choice[];
  value: string;
  onChange: (value: string) => void;
}) {
  const { language } = useLanguage();
  const selectedIndex = Math.max(0, items.findIndex((item) => item.id === value));
  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const forward = language === "he" ? "ArrowLeft" : "ArrowRight";
    const backward = language === "he" ? "ArrowRight" : "ArrowLeft";
    let next = index;
    if (event.key === forward) next = (index + 1) % items.length;
    else if (event.key === backward) next = (index - 1 + items.length) % items.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = items.length - 1;
    else return;
    event.preventDefault();
    onChange(items[next].id);
    document.getElementById(`${id}-${items[next].id}`)?.focus();
  };
  return (
    <div className="expansion-choice-tabs" role="tablist" aria-label={label}>
      {items.map((item, index) => (
        <button
          id={`${id}-${item.id}`}
          type="button"
          role="tab"
          aria-selected={selectedIndex === index}
          aria-controls={`${id}-panel`}
          tabIndex={selectedIndex === index ? 0 : -1}
          onClick={() => onChange(item.id)}
          onKeyDown={(event) => onKeyDown(event, index)}
          key={item.id}
        >
          <strong>{item.label[language]}</strong>{item.detail ? <span>{item.detail[language]}</span> : null}
        </button>
      ))}
    </div>
  );
}

function ExperienceProgress({ current, labels }: { current: number; labels: Localized[] }) {
  const { language } = useLanguage();
  return (
    <ol className="expansion-demo-progress" aria-label={language === "he" ? "התקדמות בהדגמה" : "Demo progress"}>
      {labels.map((label, index) => {
        const step = index + 1;
        const state = current > step ? "complete" : current === step ? "active" : "upcoming";
        return <li className={state} aria-current={state === "active" ? "step" : undefined} key={label.en}><span>{String(step).padStart(2, "0")}</span><strong>{label[language]}</strong></li>;
      })}
    </ol>
  );
}

function DemoConfirmation({ active, title, body, resetLabel, onReset }: { active: boolean; title: string; body: string; resetLabel: string; onReset: () => void }) {
  if (!active) return null;
  return <div className="expansion-demo-confirmation" role="status"><span>DEMO / COMPLETE</span><div><strong>{title}</strong><p>{body}</p></div><button type="button" onClick={onReset}>{resetLabel}</button></div>;
}

function ConceptFooter({ language, nextHref, nextTitle }: { language: Language; nextHref: string; nextTitle: string }) {
  const trust = language === "he" ? ["בודקים רק את האתר הציבורי", "לא צריך סיסמה", "מקבלים היקף לפני שינוי"] : ["Public website review only", "No password required", "Scope before any change"];
  return <section className="expansion-footer-cta"><span>NEXT / YOUR BUSINESS</span><div className="expansion-footer-copy"><h2>{language === "he" ? "זהו דף קונספט. העסק שלכם צריך מסלול משלו." : "This is a concept page. Your business needs its own journey."}</h2><ul>{trust.map((item) => <li key={item}>{item}</li>)}</ul></div><div className="expansion-footer-actions"><Link className="primary" href="/#contact">{language === "he" ? "בואו נבנה אותו" : "Let’s build it"}</Link><Link href={nextHref}>{language === "he" ? `הקונספט הבא · ${nextTitle}` : `Next concept · ${nextTitle}`}</Link><Link href="/portfolio">{language === "he" ? "כל העבודות" : "All work"}</Link></div></section>;
}

function MotionHero({ className, video, poster, alt, children }: { className: string; video: string; poster: string; alt: string; children: ReactNode }) {
  const [reduceMotion, setReduceMotion] = useState(true);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  return (
    <figure className={`expansion-hero-media ${className}`}>
      {reduceMotion ? <img src={poster} alt={alt} /> : <video className="additional-hero-motion" autoPlay muted loop playsInline preload="metadata" poster={poster} aria-hidden="true"><source src={video} type="video/mp4" /></video>}
      <figcaption>{children}</figcaption>
    </figure>
  );
}

const hotelMoods: Choice[] = [
  { id: "quiet", label: { he: "שקט מוחלט", en: "Complete quiet" }, detail: { he: "מרפסת פרטית ונוף פתוח", en: "Private terrace and open view" } },
  { id: "city", label: { he: "קרוב לעיר", en: "Close to the city" }, detail: { he: "הליכה לאוכל, תרבות וים", en: "Walk to food, culture and sea" } },
  { id: "family", label: { he: "מרחב למשפחה", en: "Room for family" }, detail: { he: "שני חללים וקצב גמיש", en: "Two spaces and a flexible pace" } },
];

const hotelRooms = {
  quiet: { he: ["TERRACE 04", "חדר אבן עם מרפסת לים", "₪1,180"], en: ["TERRACE 04", "Stone room with a sea terrace", "₪1,180"] },
  city: { he: ["COURTYARD 07", "סוויטה שקטה ליד הרחוב הראשי", "₪940"], en: ["COURTYARD 07", "Quiet suite near the main street", "₪940"] },
  family: { he: ["HOUSE 02", "שני חדרים וסלון פרטי", "₪1,460"], en: ["HOUSE 02", "Two rooms and a private living area", "₪1,460"] },
};

function HotelStayFinder() {
  const { language } = useLanguage();
  const [mood, setMood] = useState("quiet");
  const [nights, setNights] = useState("2");
  const [guests, setGuests] = useState("2");
  const [complete, setComplete] = useState(false);
  const [progress, setProgress] = useState(1);
  const room = hotelRooms[mood as keyof typeof hotelRooms][language];
  const itinerary = mood === "city"
    ? (language === "he" ? ["17:00 · הליכה לעיר", "20:30 · ארוחת ערב", "08:00 · קפה בחצר"] : ["17:00 · Walk into town", "20:30 · Dinner nearby", "08:00 · Courtyard coffee"])
    : mood === "family"
      ? (language === "he" ? ["16:00 · התארגנות רגועה", "18:30 · ארוחה בחדר", "09:00 · בוקר ליד הים"] : ["16:00 · Settle in slowly", "18:30 · In-room dinner", "09:00 · Morning by the sea"])
      : (language === "he" ? ["16:00 · מרפסת וים", "19:30 · ארוחה שקטה", "08:30 · בוקר ללא שעון"] : ["16:00 · Terrace and sea", "19:30 · A quiet dinner", "08:30 · A slow morning"]);
  return (
    <section className="hotel-finder" id="stay" aria-labelledby="hotel-finder-heading">
      <div className="expansion-section-heading"><span>STAY FINDER / LIVE DEMO</span><h2 id="hotel-finder-heading">{language === "he" ? "לא מתחילים מסוג החדר. מתחילים מהחופשה שרוצים." : "Don’t start with a room type. Start with the stay you want."}</h2><p>{language === "he" ? "בחרו אווירה, אורך שהייה והרכב. ההתאמה מסכמת את מה שחשוב לפני שממשיכים." : "Choose the mood, length and party. The match summarizes what matters before you continue."}</p></div>
      <ExperienceProgress current={progress} labels={[{ he: "בוחרים אווירה", en: "Choose a mood" }, { he: "מגדירים שהייה", en: "Set the stay" }, { he: "בודקים התאמה", en: "Review the match" }]} />
      <div className="hotel-finder-grid">
        <div className="hotel-finder-controls">
          <span className="expansion-field-label">01 / {language === "he" ? "איך תרצו להרגיש?" : "How should it feel?"}</span>
          <ChoiceTabs id="hotel-mood" label={language === "he" ? "בחירת אופי השהייה" : "Choose stay mood"} items={hotelMoods} value={mood} onChange={(next) => { setMood(next); setComplete(false); setProgress((value) => Math.max(value, 2)); }} />
          <div className="hotel-inline-fields">
            <fieldset><legend>02 / {language === "he" ? "לילות" : "Nights"}</legend><div>{["2", "3", "5"].map((item) => <button type="button" aria-pressed={nights === item} onClick={() => { setNights(item); setComplete(false); setProgress((value) => Math.max(value, 3)); }} key={item}>{item}</button>)}</div></fieldset>
            <fieldset><legend>03 / {language === "he" ? "אורחים" : "Guests"}</legend><div>{["2", "3", "4"].map((item) => <button type="button" aria-pressed={guests === item} onClick={() => { setGuests(item); setComplete(false); setProgress((value) => Math.max(value, 3)); }} key={item}>{item}</button>)}</div></fieldset>
          </div>
        </div>
        <article className="hotel-match" id="hotel-mood-panel" role="tabpanel" aria-live="polite">
          <img src="/media/portfolio-hotel.webp" alt="" />
          <div><span>{language === "he" ? "ההתאמה לשהייה" : "Your stay match"}</span><strong>{room[0]}</strong><p>{room[1]}</p><ol className="hotel-itinerary" aria-label={language === "he" ? "הקצב המוצע לשהייה" : "Suggested stay rhythm"}>{itinerary.map((item, index) => <li key={item}><b>{String(index + 1).padStart(2, "0")}</b><span>{item}</span></li>)}</ol><dl><div><dt>{language === "he" ? "שהייה" : "Stay"}</dt><dd>{nights} {language === "he" ? "לילות" : "nights"}</dd></div><div><dt>{language === "he" ? "אורחים" : "Guests"}</dt><dd>{guests}</dd></div><div><dt>{language === "he" ? "ללילה" : "Per night"}</dt><dd>{room[2]}</dd></div></dl><button type="button" disabled={complete} onClick={() => { setComplete(true); setProgress(4); }}>{complete ? (language === "he" ? "השהייה נשמרה בהדגמה" : "Demo stay saved") : (language === "he" ? "שומרים את ההתאמה" : "Save this match")}</button><small role="status">{language === "he" ? "הדגמת UX בלבד · לא מתבצעת הזמנה ולא נגבה תשלום" : "UX demonstration only · no booking or payment is made"}</small></div>
        </article>
      </div>
      <DemoConfirmation active={complete} title={language === "he" ? "החדר, המחיר והצעד הבא ברורים." : "The room, price and next step are clear."} body={language === "he" ? "האישור מסכם את הבחירה בלי להעמיד פנים שבוצעה הזמנה אמיתית." : "The confirmation summarizes the choice without pretending a real booking was made."} resetLabel={language === "he" ? "בדקו שהייה אחרת" : "Try another stay"} onReset={() => { setComplete(false); setProgress(1); }} />
    </section>
  );
}

export function HotelConceptPage() {
  const { language } = useLanguage();
  return (
    <ConceptShell variant="hotel" brand="MARÉ / HOUSE" nav={[{ href: "#approach", label: { he: "החוויה", en: "Experience" } }, { href: "#stay", label: { he: "מצאו חדר", en: "Find a room" } }, { href: "#arrival", label: { he: "ההגעה", en: "Arrival" } }]}>
      <section className="expansion-hero hotel-hero" id="top"><div className="expansion-hero-copy"><p>SEA / STONE / SLOW DAYS</p><h1>{language === "he" ? <>חופשה טובה מתחילה<em>בבחירה שקטה.</em></> : <>A good stay starts<em>with a quiet choice.</em></>}</h1><p>{language === "he" ? "בית אירוח קטן ליד הים שמחליף רשימת חדרים ארוכה בהתאמה קצרה, שקופה ורגועה." : "A small coastal house that replaces a long room list with a short, transparent and calm match."}</p><a href="#stay">{language === "he" ? "מצאו את השהייה שלכם" : "Find your stay"}</a></div><MotionHero className="hotel-hero-media" video="/media/portfolio-hotel-motion.mp4" poster="/media/portfolio-hotel.webp" alt={language === "he" ? "חדר אירוח מאבן עם מרפסת ונוף לים" : "Stone guest room with a terrace and sea view"}><strong>12</strong><span>{language === "he" ? "חדרים בלבד" : "rooms only"}</span></MotionHero></section>
      <section className="hotel-approach" id="approach"><span>01 / HOSPITALITY</span><h2>{language === "he" ? "פחות אפשרויות. יותר ודאות שהגעתם למקום הנכון." : "Fewer options. More confidence you found the right place."}</h2><div><article><b>01</b><strong>{language === "he" ? "מתחילים בתחושה" : "Start with a feeling"}</strong><p>{language === "he" ? "שקט, עיר או מרחב משפחתי — לפני שמות החדרים." : "Quiet, city or family space—before room names."}</p></article><article><b>02</b><strong>{language === "he" ? "רואים מחיר מלא" : "See the full price"}</strong><p>{language === "he" ? "מה כלול ומה לא, לפני מסירת פרטים." : "What is included and what is not, before sharing details."}</p></article><article><b>03</b><strong>{language === "he" ? "מגיעים מוכנים" : "Arrive prepared"}</strong><p>{language === "he" ? "הגעה, חניה וצ׳ק-אין מוסברים מראש." : "Arrival, parking and check-in explained upfront."}</p></article></div></section>
      <HotelStayFinder />
      <section className="expansion-steps hotel-arrival" id="arrival"><span>ARRIVAL / WITHOUT GUESSING</span><h2>{language === "he" ? "יודעים בדיוק מה קורה מהרגע שמגיעים." : "Know exactly what happens from the moment you arrive."}</h2><div><article><b>01</b><h3>{language === "he" ? "לפני הדרך" : "Before the trip"}</h3><p>{language === "he" ? "מקבלים הוראות קצרות, כתובת מדויקת ואפשרויות חניה." : "Receive concise directions, the exact address and parking options."}</p></article><article><b>02</b><h3>{language === "he" ? "בקבלה" : "At reception"}</h3><p>{language === "he" ? "תהליך קצר עם אדם אמיתי, בלי טופס חוזר." : "A short human welcome without repeating a form."}</p></article><article><b>03</b><h3>{language === "he" ? "בחדר" : "In the room"}</h3><p>{language === "he" ? "כל מה שצריך לערב הראשון נמצא במקום אחד." : "Everything needed for the first evening is in one place."}</p></article></div></section>
      <PortfolioExperienceLayer projectId="hotel" />
      <ConceptFooter language={language} nextHref="/portfolio/fashion" nextTitle="FORM Edit" />
    </ConceptShell>
  );
}

const fashionNeeds: Choice[] = [
  { id: "work", label: { he: "יום עבודה", en: "Workday" }, detail: { he: "שכבה מדויקת לכל היום", en: "A precise all-day layer" } },
  { id: "weekend", label: { he: "סוף שבוע", en: "Weekend" }, detail: { he: "נינוח, אבל לא מקרי", en: "Relaxed, never accidental" } },
  { id: "event", label: { he: "ערב", en: "Evening" }, detail: { he: "פריט אחד שמחזיק את המראה", en: "One piece that holds the look" } },
];

const fashionLooks = {
  work: { he: ["COBALT / 01", "ז׳קט צמר רך בגזרה נקייה", "₪690"], en: ["COBALT / 01", "Soft wool jacket with a clean cut", "₪690"] },
  weekend: { he: ["IVORY / 03", "סריג שכבות נושם", "₪420"], en: ["IVORY / 03", "Breathable layering knit", "₪420"] },
  event: { he: ["INK / 05", "מעיל קצר עם קו פיסולי", "₪780"], en: ["INK / 05", "Short coat with a sculptural line", "₪780"] },
};

function FashionEdit() {
  const { language } = useLanguage();
  const [need, setNeed] = useState("work");
  const [size, setSize] = useState("");
  const [tone, setTone] = useState("cobalt");
  const [complete, setComplete] = useState(false);
  const [progress, setProgress] = useState(1);
  const look = fashionLooks[need as keyof typeof fashionLooks][language];
  return (
    <section className="fashion-edit" id="edit" aria-labelledby="fashion-edit-heading">
      <div className="expansion-section-heading"><span>WARDROBE EDIT / LIVE DEMO</span><h2 id="fashion-edit-heading">{language === "he" ? "לא גוללים קולקציה. בוחרים מה היום צריך לעשות." : "Don’t scroll a collection. Choose what today needs to do."}</h2><p>{language === "he" ? "הקשר ומידה מצמצמים את החנות לפריט אחד עם סיבה ברורה להיות בארון." : "Context and size narrow the store to one item with a clear reason to belong."}</p></div>
      <ExperienceProgress current={progress} labels={[{ he: "בוחרים רגע", en: "Choose a moment" }, { he: "מתאימים מידה", en: "Match a size" }, { he: "בודקים פריט", en: "Review the item" }]} />
      <div className="fashion-edit-grid">
        <div className="fashion-edit-controls">
          <span className="expansion-field-label">01 / {language === "he" ? "לאיזה רגע?" : "For which moment?"}</span>
          <ChoiceTabs id="fashion-need" label={language === "he" ? "בחירת שימוש" : "Choose use"} items={fashionNeeds} value={need} onChange={(next) => { setNeed(next); setComplete(false); setProgress((value) => Math.max(value, 2)); }} />
          <span className="expansion-field-label">02 / {language === "he" ? "מידה" : "Size"}</span>
          <div className="fashion-sizes" role="group" aria-label={language === "he" ? "בחירת מידה" : "Choose size"}>
            {["S", "M", "L", "XL"].map((item) => <button type="button" aria-pressed={size === item} onClick={() => { setSize(item); setComplete(false); setProgress((value) => Math.max(value, 3)); }} key={item}>{item}</button>)}
          </div>
          <details className="fashion-size-guide">
            <summary>{language === "he" ? "איך בוחרים מידה?" : "How do I choose a size?"}</summary>
            <p>{language === "he" ? "גזרה ישרה ונינוחה. הדוגמן לובש M. בחרו לפי היקף חזה, לא כדי לשנות את אופי הגזרה." : "A relaxed straight cut. The model wears M. Choose by chest measurement, not to change the intended silhouette."}</p>
          </details>
          <span className="expansion-field-label">03 / {language === "he" ? "גוון" : "Tone"}</span>
          <div className="fashion-swatches" role="radiogroup" aria-label={language === "he" ? "בחירת גוון" : "Choose tone"}>
            {["cobalt", "ink", "sand"].map((item) => <button type="button" role="radio" aria-checked={tone === item} aria-label={item} data-tone={item} onClick={() => { setTone(item); setComplete(false); setProgress((value) => Math.max(value, 3)); }} key={item}><span /></button>)}
          </div>
        </div>
        <article className="fashion-look" data-tone={tone} id="fashion-need-panel" role="tabpanel" aria-live="polite">
          <div className="fashion-image-stage">
            <img src="/media/portfolio-fashion-on-body.webp" alt={language === "he" ? "דוגמן לובש ז׳קט צמר קובלט מעל סריג בהיר" : "Model wearing a cobalt wool jacket over an ivory knit"} />
            <b aria-hidden="true">{String(["work", "weekend", "event"].indexOf(need) + 1).padStart(2, "0")}</b>
            <span>{tone.toUpperCase()}</span>
          </div>
          <div>
            <span>EDIT / {size || "—"}</span>
            <strong>{look[0]}</strong>
            <p>{look[1]}</p>
            <div className="fashion-fit-note"><b>{language === "he" ? "התאמה" : "Fit"}</b><span>{language === "he" ? "גזרה ישרה ונינוחה · הדוגמן לובש M" : "Relaxed straight cut · model wears M"}</span></div>
            <b>{look[2]}</b>
            <div className="fashion-decision-reassurance">{language === "he" ? "החלפת מידה ללא עלות · משלוח תוך יומיים · החזרה תוך 14 יום" : "Free size exchange · dispatch in 2 days · 14-day return"}</div>
            <button type="button" disabled={complete || !size} onClick={() => { setComplete(true); setProgress(4); }}>
              {complete ? (language === "he" ? "הפריט נוסף בהדגמה" : "Demo item added") : !size ? (language === "he" ? "בחרו מידה כדי להמשיך" : "Choose a size to continue") : (language === "he" ? `הוסיפו ${size} לבחירה` : `Add size ${size} to selection`)}
            </button>
            <small role="status">{language === "he" ? "הדגמת UX בלבד · לא מתבצעת רכישה ולא נשמרת מידה" : "UX demonstration only · no purchase is made and size is not stored"}</small>
          </div>
        </article>
      </div>
      <DemoConfirmation active={complete} title={language === "he" ? "הפריט, המידה והמחיר מסוכמים במקום אחד." : "Item, size and price are summarized in one place."} body={language === "he" ? "כך חנות יכולה לתת ביטחון בלי לחץ, ספירה לאחור או מחסור מדומה." : "A store can create confidence without pressure, countdowns or fake scarcity."} resetLabel={language === "he" ? "ערכו בחירה חדשה" : "Create another edit"} onReset={() => { setComplete(false); setSize(""); setProgress(1); }} />
    </section>
  );
}

export function FashionConceptPage() {
  const { language } = useLanguage();
  return (
    <ConceptShell variant="fashion" brand="FORM / EDIT" nav={[{ href: "#principles", label: { he: "הגישה", en: "Approach" } }, { href: "#edit", label: { he: "ערכו בחירה", en: "Build an edit" } }, { href: "#details", label: { he: "הפרטים", en: "Details" } }]}>
      <section className="expansion-hero fashion-hero" id="top"><div className="expansion-hero-copy"><p>FEWER / STRONGER / LONGER</p><h1>{language === "he" ? <>לא עוד קולקציה.<em>בחירה שמחזיקה.</em></> : <>Not another collection.<em>A choice that lasts.</em></>}</h1><p>{language === "he" ? "חנות אופנה שמתחילה ברגע של הלקוח, מסבירה התאמה ומורידה רעש לפני הוספה לסל." : "A fashion store that starts with the customer’s moment, explains fit and removes noise before the bag."}</p><a href="#edit">{language === "he" ? "ערכו את הבחירה שלכם" : "Build your edit"}</a></div><MotionHero className="fashion-hero-media" video="/media/portfolio-fashion-motion.mp4" poster="/media/portfolio-fashion.webp" alt={language === "he" ? "ז׳קט כחול וסריג בהיר בסטודיו מינימלי" : "Blue jacket and ivory knit in a minimal studio"}><strong>09</strong><span>{language === "he" ? "פריטים בעריכה" : "pieces in the edit"}</span></MotionHero></section>
      <section className="fashion-principles" id="principles"><span>01 / EDITED COMMERCE</span><h2>{language === "he" ? "חנות טובה לא מציגה הכול. היא עוזרת לבחור נכון." : "A good store does not show everything. It helps you choose well."}</h2><div><article><b>01</b><strong>{language === "he" ? "הקשר לפני קטגוריה" : "Context before category"}</strong><p>{language === "he" ? "מתחילים במה שהפריט צריך לעשות." : "Start with what the item needs to do."}</p></article><article><b>02</b><strong>{language === "he" ? "מידה בלי ניחוש" : "Sizing without guessing"}</strong><p>{language === "he" ? "מידות, גזרה וחומר בשפה פשוטה." : "Size, cut and material in plain language."}</p></article><article><b>03</b><strong>{language === "he" ? "בלי לחץ מזויף" : "No false pressure"}</strong><p>{language === "he" ? "שקיפות במקום טיימרים ומחסור מדומה." : "Transparency instead of timers and fake scarcity."}</p></article></div></section>
      <FashionEdit />
      <section className="fashion-details" id="details"><div><span>PRODUCT / CLARITY</span><h2>{language === "he" ? "כל פרט עונה על שאלה אמיתית." : "Every detail answers a real question."}</h2></div><div><details open><summary>{language === "he" ? "איך זה יושב?" : "How does it fit?"}</summary><p>{language === "he" ? "קו כתף, אורך וגמישות מוסברים לפני הבחירה." : "Shoulder line, length and flexibility are explained before selection."}</p></details><details><summary>{language === "he" ? "ממה זה עשוי?" : "What is it made from?"}</summary><p>{language === "he" ? "הרכב, תחושה ודרך טיפול בלי מילים מעורפלות." : "Composition, hand feel and care without vague language."}</p></details><details><summary>{language === "he" ? "מה קורה אם זה לא מתאים?" : "What if it does not fit?"}</summary><p>{language === "he" ? "מדיניות החלפה קצרה וברורה ליד ההחלטה." : "A short, clear exchange policy beside the decision."}</p></details></div></section>
      <PortfolioExperienceLayer projectId="fashion" />
      <ConceptFooter language={language} nextHref="/portfolio/real-estate" nextTitle="HABITAT Homes" />
    </ConceptShell>
  );
}

const homeNeeds: Choice[] = [
  { id: "city", label: { he: "קרוב להכול", en: "Close to everything" }, detail: { he: "הליכה, תחבורה ושכונה פעילה", en: "Walkability, transit and an active area" } },
  { id: "quiet", label: { he: "רחוב שקט", en: "A quiet street" }, detail: { he: "אור, ירוק ופחות תנועה", en: "Light, greenery and less traffic" } },
  { id: "family", label: { he: "לגדול בבית", en: "Room to grow" }, detail: { he: "מרחב גמיש לשנים קדימה", en: "Flexible space for years ahead" } },
];

const homeMatches = {
  city: { he: ["LEV / 14", "דירת 3 חדרים ליד הרחוב הראשי", "₪3.18M"], en: ["LEV / 14", "Three-room home near the main street", "₪3.18M"] },
  quiet: { he: ["GARDEN / 06", "דירת 4 חדרים מול גינה", "₪3.46M"], en: ["GARDEN / 06", "Four-room home facing a garden", "₪3.46M"] },
  family: { he: ["HOUSE / 09", "דירת 5 חדרים עם חלל עבודה", "₪4.12M"], en: ["HOUSE / 09", "Five-room home with a work space", "₪4.12M"] },
};

const homeScores = { city: [96, 62, 71], quiet: [58, 95, 84], family: [72, 81, 97] };

function HomeMatcher() {
  const { language } = useLanguage();
  const [need, setNeed] = useState("quiet");
  const [rooms, setRooms] = useState("4");
  const [timing, setTiming] = useState("month");
  const [complete, setComplete] = useState(false);
  const [progress, setProgress] = useState(1);
  const match = homeMatches[need as keyof typeof homeMatches][language];
  const scores = homeScores[need as keyof typeof homeScores];
  const scoreLabels = language === "he" ? ["הליכה", "שקט", "גמישות"] : ["Walkability", "Quiet", "Flexibility"];
  return (
    <section className="home-matcher" id="match" aria-labelledby="home-matcher-heading">
      <div className="expansion-section-heading"><span>HOME MATCHER / LIVE DEMO</span><h2 id="home-matcher-heading">{language === "he" ? "לא מתחילים ממפה מלאה. מתחילים מהחיים שרוצים לחיות." : "Don’t start with a crowded map. Start with the life you want."}</h2><p>{language === "he" ? "שלוש בחירות קצרות יוצרות התאמה שאפשר להבין לפני שמשאירים פרטים או קובעים סיור." : "Three short choices create a match you can understand before sharing details or booking a tour."}</p></div>
      <ExperienceProgress current={progress} labels={[{ he: "בוחרים סגנון חיים", en: "Choose a lifestyle" }, { he: "מגדירים צורך", en: "Set the need" }, { he: "מכינים סיור", en: "Prepare a tour" }]} />
      <div className="home-matcher-grid"><div className="home-matcher-controls"><span className="expansion-field-label">01 / {language === "he" ? "בחרו נקודת חיים על המפה" : "Choose your place on the map"}</span><div className="home-map" role="radiogroup" aria-label={language === "he" ? "בחירת סגנון חיים מהמפה" : "Choose lifestyle from the map"}><span aria-hidden="true" /><span aria-hidden="true" />{homeNeeds.map((item, index) => <button type="button" role="radio" aria-checked={need === item.id} className={`home-map-pin pin-${index + 1}`} onClick={() => { setNeed(item.id); setComplete(false); setProgress((value) => Math.max(value, 2)); }} key={item.id}><b>{String(index + 1).padStart(2, "0")}</b><span>{item.label[language]}</span></button>)}</div><span className="expansion-field-label">02 / {language === "he" ? "חדרים" : "Rooms"}</span><div className="home-inline-options" role="group" aria-label={language === "he" ? "בחירת מספר חדרים" : "Choose rooms"}>{["3", "4", "5"].map((item) => <button type="button" aria-pressed={rooms === item} onClick={() => { setRooms(item); setComplete(false); setProgress((value) => Math.max(value, 3)); }} key={item}>{item}</button>)}</div><span className="expansion-field-label">03 / {language === "he" ? "מתי תרצו לעבור?" : "When do you want to move?"}</span><div className="home-timing" role="group" aria-label={language === "he" ? "בחירת מועד מעבר" : "Choose move timing"}><button type="button" aria-pressed={timing === "month"} onClick={() => { setTiming("month"); setComplete(false); setProgress((value) => Math.max(value, 3)); }}>{language === "he" ? "בחודש הקרוב" : "Within a month"}</button><button type="button" aria-pressed={timing === "quarter"} onClick={() => { setTiming("quarter"); setComplete(false); setProgress((value) => Math.max(value, 3)); }}>{language === "he" ? "ברבעון הקרוב" : "This quarter"}</button></div></div><article className="home-match-card" id="home-need-panel" role="tabpanel" aria-live="polite"><div className="home-match-media"><img src="/media/portfolio-real-estate.webp" alt="" /><span>{language === "he" ? "התאמה חיה" : "Live match"}</span></div><div><span>{language === "he" ? "הבית המוביל" : "Leading match"}</span><strong>{match[0]}</strong><p>{match[1]}</p><div className="home-scorecard">{scores.map((score, index) => <div key={scoreLabels[index]}><span><b>{scoreLabels[index]}</b><i>{score}%</i></span><meter min="0" max="100" value={score}>{score}%</meter></div>)}</div><dl><div><dt>{language === "he" ? "חדרים" : "Rooms"}</dt><dd>{rooms}</dd></div><div><dt>{language === "he" ? "מחיר מבוקש" : "Asking price"}</dt><dd>{match[2]}</dd></div><div><dt>{language === "he" ? "מעבר" : "Move"}</dt><dd>{timing === "month" ? (language === "he" ? "חודש" : "One month") : (language === "he" ? "רבעון" : "Quarter")}</dd></div></dl><button type="button" disabled={complete} onClick={() => { setComplete(true); setProgress(4); }}>{complete ? (language === "he" ? "הסיור מוכן בהדגמה" : "Demo tour ready") : (language === "he" ? "מכינים בקשת סיור" : "Prepare a tour request")}</button><small role="status">{language === "he" ? "הדגמת UX בלבד · לא נשלחת פנייה ולא נאספים פרטים" : "UX demonstration only · no request is sent and no details are collected"}</small></div></article></div>
      <DemoConfirmation active={complete} title={language === "he" ? "הסיור מתחיל עם הקשר ברור." : "The tour starts with clear context."} body={language === "he" ? "ההתאמה מסכמת את הצרכים ומבהירה שלא נשלחה פנייה אמיתית." : "The match summarizes the needs and confirms that no real request was sent."} resetLabel={language === "he" ? "חפשו בית אחר" : "Match another home"} onReset={() => { setComplete(false); setProgress(1); }} />
    </section>
  );
}

export function RealEstateConceptPage() {
  const { language } = useLanguage();
  return (
    <ConceptShell variant="real-estate" brand="HABITAT / HOMES" nav={[{ href: "#principles", label: { he: "הגישה", en: "Approach" } }, { href: "#match", label: { he: "מצאו בית", en: "Find a home" } }, { href: "#tour", label: { he: "הסיור", en: "Tour" } }]}>
      <section className="expansion-hero home-hero" id="top"><div className="expansion-hero-copy"><p>PLACE / LIGHT / EVERYDAY LIFE</p><h1>{language === "he" ? <>לא מחפשים נכס.<em>מחפשים חיים שמתאימים.</em></> : <>Don’t search for property.<em>Find a life that fits.</em></>}</h1><p>{language === "he" ? "משרד תיווך שמחליף אלפי סיכות על מפה בהתאמה מובנת, שקיפות ותיאום סיור בלי לחץ." : "A property studio that replaces thousands of map pins with an understandable match, transparency and a no-pressure tour."}</p><a href="#match">{language === "he" ? "מצאו את הבית המתאים" : "Find the right home"}</a></div><MotionHero className="home-hero-media" video="/media/portfolio-real-estate-motion.mp4" poster="/media/portfolio-real-estate.webp" alt={language === "he" ? "סלון מואר בדירה עירונית עם נוף ירוק" : "Bright urban apartment living room with a leafy view"}><strong>{language === "he" ? "מידע מלא" : "Full context"}</strong><span>{language === "he" ? "לפני סיור" : "before a tour"}</span></MotionHero></section>
      <section className="home-principles" id="principles"><div><span>01 / ORIENTATION</span><h2>{language === "he" ? "בחירה גדולה צריכה להתחיל בשאלות קטנות ונכונות." : "A big decision should begin with small, useful questions."}</h2></div><div><article><b>{language === "he" ? "אזור" : "Area"}</b><p>{language === "he" ? "לא רק כתובת — קצב, הליכה ומה קורה ברחוב." : "Not just an address—pace, walkability and street life."}</p></article><article><b>{language === "he" ? "בית" : "Home"}</b><p>{language === "he" ? "אור, חלוקה וגמישות לפני תמונות יפות." : "Light, layout and flexibility before pretty photos."}</p></article><article><b>{language === "he" ? "תהליך" : "Process"}</b><p>{language === "he" ? "מחיר, מסמכים וצעד הבא בלי עמימות." : "Price, documents and next step without ambiguity."}</p></article></div></section>
      <HomeMatcher />
      <section className="expansion-steps home-tour" id="tour"><span>TOUR / THREE USEFUL MOMENTS</span><h2>{language === "he" ? "סיור שלא רק מרשים. הוא עוזר להחליט." : "A tour that does more than impress. It helps you decide."}</h2><div><article><b>01</b><h3>{language === "he" ? "לפני" : "Before"}</h3><p>{language === "he" ? "מקבלים תכנית, נתונים ושאלות שכדאי לבדוק." : "Receive the plan, key facts and questions worth checking."}</p></article><article><b>02</b><h3>{language === "he" ? "במהלך" : "During"}</h3><p>{language === "he" ? "בודקים אור, רעש, אחסון וזרימה בחלל." : "Check light, noise, storage and spatial flow."}</p></article><article><b>03</b><h3>{language === "he" ? "אחרי" : "After"}</h3><p>{language === "he" ? "מקבלים סיכום ענייני בלי לחץ להחליט במקום." : "Receive a factual summary without pressure to decide immediately."}</p></article></div></section>
      <PortfolioExperienceLayer projectId="real-estate" />
      <ConceptFooter language={language} nextHref="/portfolio/hotel" nextTitle="MARÉ House" />
    </ConceptShell>
  );
}
