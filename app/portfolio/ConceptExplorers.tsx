"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useState, type Dispatch, type FormEvent, type KeyboardEvent, type SetStateAction } from "react";

function moveTab(
  event: KeyboardEvent<HTMLButtonElement>,
  index: number,
  count: number,
  setActive: Dispatch<SetStateAction<number>>,
  idPrefix: string,
) {
  let next = index;
  if (event.key === "ArrowLeft") next = (index + 1) % count;
  else if (event.key === "ArrowRight") next = (index - 1 + count) % count;
  else if (event.key === "Home") next = 0;
  else if (event.key === "End") next = count - 1;
  else return;

  event.preventDefault();
  setActive(next);
  document.getElementById(`${idPrefix}-${next}`)?.focus();
}

type JourneyItem = { href: `#${string}`; label: string; ariaLabel?: string };

export function ConceptJourneyNav({
  className,
  ariaLabel,
  context,
  items,
}: {
  className: string;
  ariaLabel: string;
  context: string;
  items: JourneyItem[];
}) {
  const itemKey = items.map((item) => item.href).join("|");
  const [active, setActive] = useState(items[0]?.href ?? "");

  useEffect(() => {
    const ids = itemKey.split("|").map((href) => href.slice(1));
    let frame = 0;
    const sync = () => {
      frame = 0;
      const checkpoint = window.innerHeight * .36;
      let next = ids[0] ?? "";
      for (const id of ids) {
        const section = document.getElementById(id);
        if (!section) continue;
        const bounds = section.getBoundingClientRect();
        if (bounds.top <= checkpoint && bounds.bottom > 0) next = id;
      }
      setActive((current) => current === `#${next}` ? current : `#${next}`);
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(sync);
    };
    sync();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [itemKey]);

  return (
    <nav className={`concept-journey-nav ${className}`} aria-label={ariaLabel}>
      <span>{context}</span>
      {items.map((item, index) => (
        <a
          className={index === items.length - 1 ? "journey-nav-cta" : undefined}
          href={item.href}
          aria-label={item.ariaLabel}
          aria-current={active === item.href ? "location" : undefined}
          onClick={() => setActive(item.href)}
          key={item.href}
        >{item.label}</a>
      ))}
    </nav>
  );
}

type ChoiceOption = { value: string; label: string; note?: string };

function ChoiceGroup({
  legend,
  name,
  options,
  value,
  onChange,
}: {
  legend: string;
  name: string;
  options: ChoiceOption[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <fieldset className="concept-choice-group">
      <legend>{legend}</legend>
      <div>
        {options.map((option) => (
          <label className={value === option.value ? "selected" : ""} key={option.value}>
            <input type="radio" name={name} value={option.value} checked={value === option.value} onChange={() => onChange(option.value)} />
            <span><strong>{option.label}</strong>{option.note && <small>{option.note}</small>}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

const dentalRoutes = [
  {
    label: "בדיקה כללית",
    eyebrow: "להבין איפה עומדים",
    title: "מתחילים מתמונה ברורה — לא מרשימת טיפולים.",
    description: "פגישה ראשונה שמרכזת שיחה, בדיקה והסבר מסודר על מה דחוף, מה מומלץ ומה יכול לחכות.",
    duration: "45 דקות",
    steps: ["שיחה על מה שמפריע לכם", "בדיקה וסריקה לפי הצורך", "תכנית כתובה עם חלופות"],
  },
  {
    label: "שיפור החיוך",
    eyebrow: "לבדוק אפשרויות בלי לחץ",
    title: "מגדירים יחד מה רוצים לשנות ומה חשוב לשמור.",
    description: "המסלול מתחיל בציפיות ובבריאות הפה, ורק אחר כך מציג חלופות אסתטיות ברורות להשוואה.",
    duration: "פגישת ייעוץ",
    steps: ["מגדירים תוצאה רצויה", "בודקים התאמה קלינית", "משווים חלופות ושלבים"],
  },
  {
    label: "יישור שקוף",
    eyebrow: "לראות את הדרך מראש",
    title: "מבינים את המסלול, משך הליווי ונקודות הבקרה.",
    description: "הייעוץ מסביר איך מתבצע התכנון הדיגיטלי ומה נדרש לאורך הדרך, לפני שמחליטים אם להתקדם.",
    duration: "בדיקת התאמה",
    steps: ["בדיקת התאמה ראשונית", "סריקה ותכנון דיגיטלי", "לוח זמנים ונקודות מעקב"],
  },
  {
    label: "חוות דעת נוספת",
    eyebrow: "לעשות סדר בהחלטה",
    title: "מגיעים עם המידע הקיים ויוצאים עם הסבר עצמאי.",
    description: "עוברים על צילומים, מסמכים וחלופות שכבר קיבלתם כדי להבין את השיקולים ולנסח שאלות להמשך.",
    duration: "ללא התחייבות",
    steps: ["עוברים על החומר הקיים", "מחדדים את נקודות ההחלטה", "מקבלים סיכום ברור להמשך"],
  },
];

export function DentalPathfinder() {
  const [active, setActive] = useState(0);
  const route = dentalRoutes[active];

  return (
    <section className="dental-pathfinder" id="pathfinder" aria-labelledby="dental-pathfinder-heading">
      <header>
        <span>START WITH YOUR QUESTION</span>
        <h2 id="dental-pathfinder-heading">מה תרצו להבין<br />בפגישה הראשונה?</h2>
        <p>בחרו את הנושא שהכי קרוב אליכם. האתר מסדר את הצעד הבא בלי לבקש מכם לאבחן את עצמכם.</p>
      </header>
      <div className="dental-pathfinder-shell">
        <div className="dental-pathfinder-tabs" role="tablist" aria-label="בחירת מטרת הפגישה">
          {dentalRoutes.map((item, index) => (
            <button
              id={`dental-route-tab-${index}`}
              type="button"
              role="tab"
              aria-selected={active === index}
              aria-controls="dental-route-panel"
              tabIndex={active === index ? 0 : -1}
              className={active === index ? "active" : ""}
              onClick={() => setActive(index)}
              onKeyDown={(event) => moveTab(event, index, dentalRoutes.length, setActive, "dental-route-tab")}
              key={item.label}
            >
              <span>0{index + 1}</span><strong>{item.label}</strong><i aria-hidden="true">←</i>
            </button>
          ))}
        </div>
        <article
          key={active}
          className="dental-pathfinder-result"
          id="dental-route-panel"
          role="tabpanel"
          aria-labelledby={`dental-route-tab-${active}`}
        >
          <div className="dental-result-meta"><span>{route.eyebrow}</span><strong>{route.duration}</strong></div>
          <h3>{route.title}</h3>
          <p>{route.description}</p>
          <ol>{route.steps.map((step, index) => <li key={step}><span>0{index + 1}</span>{step}</li>)}</ol>
          <div className="dental-result-action">
            <a href="#appointment">קובעים בדיקה ראשונה ←</a>
            <small>הבחירה מסבירה את מסלול הפגישה ואינה אבחון רפואי.</small>
          </div>
        </article>
      </div>
    </section>
  );
}

const restaurantDishes = [
  {
    moment: "לפתוח",
    name: "עגבנייה חרוכה",
    description: "פתיחה חמה ורעננה שמביאה לשולחן את האש, החמיצות והלחם הראשון.",
    image: "/media/restaurant-tomato.webp",
    motion: "/media/restaurant-tomato-motion.mp4",
    alt: "עגבניות חרוכות על לאבנה מעושנת לצד לחם חם",
    details: [["בצלחת", "לאבנה מעושנת · שמן עשבים · לחם טאבון"], ["לצד", "כוס לבן מינרלי או סודה עם הדרים"], ["הקצב", "מגיעה ראשונה ומיועדת למרכז השולחן"]],
  },
  {
    moment: "לחלוק",
    name: "דג על האש",
    description: "המנה המרכזית של הערב: צלייה מדויקת, רוטב בהיר ותוספות שלא מסתירות את הים.",
    image: "/media/restaurant-fish.webp",
    alt: "דג צלוי על האש עם שומר ולימון כבוש",
    details: [["בצלחת", "חמאת לימון כבוש · שומר צעיר · ציר שקוף"], ["לצד", "יין מקומי קר עם גוף עדין"], ["הקצב", "מגיעה אחרי הפתיחות ומתאימה לחלוקה"]],
  },
  {
    moment: "לסיים",
    name: "שוקולד ושמן זית",
    description: "סיום מריר, קר ומלוח במידה — כזה שנותן לערב נקודת סיום ולא רק עוד מנה.",
    image: "/media/restaurant-dessert.webp",
    alt: "קינוח שוקולד מריר עם גלידת וניל ושמן זית",
    details: [["בצלחת", "קרם שוקולד · מלח ים · גלידת וניל מעושן"], ["לצד", "אספרסו קצר או כוס מתקתקה"], ["הקצב", "מוגשת אחרי הפסקה קצרה מהאש"]],
  },
];

export function RestaurantMenuExplorer() {
  const [active, setActive] = useState(0);
  const dish = restaurantDishes[active];

  return (
    <section className="restaurant-menu restaurant-menu-explorer" id="menu" aria-labelledby="restaurant-menu-heading">
      <header className="restaurant-menu-head">
        <div><span>THE TASTING FLOW / 03</span><h2 id="restaurant-menu-heading">שלושה רגעים.<br />ארוחה אחת.</h2></div>
        <p id="story">התפריט משתנה עם השוק, אבל הערב נשאר ברור: פתיחה שמדליקה תיאבון, מרכז שולחן עמוק וסיום ששווה לחכות לו.</p>
      </header>
      <div className="restaurant-menu-stage">
        <div className="restaurant-dish-media">
          {dish.motion ? (
            <><img src={dish.image} alt={dish.alt} /><video key={dish.motion} autoPlay muted loop playsInline preload="metadata" poster={dish.image} aria-hidden="true"><source src={dish.motion} type="video/mp4" /></video></>
          ) : <img src={dish.image} alt={dish.alt} />}
          <span>0{active + 1} / 03</span>
          <small>בחרו רגע כדי להחליף מנה</small>
        </div>
        <div className="restaurant-dish-panel">
          <div className="restaurant-dish-tabs" role="tablist" aria-label="בחירת רגע בארוחה">
            {restaurantDishes.map((item, index) => (
              <button
                id={`dish-tab-${index}`}
                type="button"
                role="tab"
                aria-selected={active === index}
                aria-controls="dish-panel"
                tabIndex={active === index ? 0 : -1}
                className={active === index ? "active" : ""}
                onClick={() => setActive(index)}
                onKeyDown={(event) => moveTab(event, index, restaurantDishes.length, setActive, "dish-tab")}
                key={item.moment}
              ><span>0{index + 1}</span>{item.moment}</button>
            ))}
          </div>
          <article key={active} id="dish-panel" role="tabpanel" aria-labelledby={`dish-tab-${active}`}>
            <span>0{active + 1} · {dish.moment}</span>
            <h3>{dish.name}</h3>
            <p>{dish.description}</p>
            <dl>{dish.details.map(([term, value]) => <div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}</dl>
            <a href="#reserve">רוצים את הערב הזה? שומרים שולחן ←</a>
          </article>
        </div>
      </div>
    </section>
  );
}

const architectureProjects = [
  {
    label: "בית",
    location: "קיסריה",
    name: "בית בין אור וצל",
    image: "/media/architecture-house.webp",
    motion: "/media/architecture-house-motion.mp4",
    alt: "בית עכשווי סביב חצר פנימית עם עץ זית",
    summary: "בית שמרגיש פתוח בלי לוותר על פרטיות, דרך חצר פנימית שמארגנת את האור ואת התנועה.",
    facts: [["BRIEF", "פתיחות, פרטיות ואירוח סביב לב ירוק"], ["CONSTRAINT", "מגרש ארוך, חזית מערבית ושכנים קרובים"], ["MOVE", "חצר פנימית שמפרידה ומחברת בין האגפים"], ["RESULT", "אור נשלט ומבט ירוק מכל אזור משותף"]],
  },
  {
    label: "אירוח",
    location: "יפו",
    name: "חצר פנימית",
    image: "/media/architecture-hotel.webp",
    alt: "חצר מלון בוטיק ביפו בין אבן היסטורית ותוספת זכוכית",
    summary: "שימור מעטפת האבן לצד תוספת שקטה מזכוכית, כך שהישן והחדש נשארים קריאים.",
    facts: [["BRIEF", "מלון קטן שמרגיש מקומי ולא תיירותי"], ["CONSTRAINT", "מבנה לשימור ומערכות חדשות במעטפת קיימת"], ["MOVE", "החצר הופכת ללובי פתוח ולציר ההתמצאות"], ["RESULT", "חוויה אינטימית עם זהות יפואית ברורה"]],
  },
  {
    label: "עבודה",
    location: "תל אביב",
    name: "סטודיו פתוח",
    image: "/media/architecture-studio.webp",
    alt: "סטודיו עבודה פתוח בתל אביב עם בטון ועץ",
    summary: "חלל עבודה גמיש שמאפשר ריכוז, מפגש ושינוי לאורך היום בלי להעמיס מחיצות.",
    facts: [["BRIEF", "צוותים משתנים ויותר מפגש לא מתוכנן"], ["CONSTRAINT", "עומק גדול ומעט אור טבעי במרכז הקומה"], ["MOVE", "גרעין שירות כהה וסביבו טבעת עבודה מוארת"], ["RESULT", "התמצאות ברורה ושימוש גמיש לאורך היום"]],
  },
];

export function ArchitectureProjectExplorer() {
  const [active, setActive] = useState(0);
  const project = architectureProjects[active];

  return (
    <section className="arch-projects arch-project-explorer" id="projects" aria-labelledby="arch-projects-heading">
      <header className="arch-project-head">
        <h2 id="arch-projects-heading">Selected<br />Spaces / 03</h2>
        <p id="method">בחרו פרויקט כדי לראות לא רק תמונה סופית, אלא את השאלה, המגבלה והמהלך התכנוני שהובילו אליה.</p>
      </header>
      <div className="arch-explorer-tabs" role="tablist" aria-label="בחירת פרויקט אדריכלי">
        {architectureProjects.map((item, index) => (
          <button
            id={`arch-project-tab-${index}`}
            type="button"
            role="tab"
            aria-selected={active === index}
            aria-controls="arch-project-panel"
            tabIndex={active === index ? 0 : -1}
            className={active === index ? "active" : ""}
            onClick={() => setActive(index)}
            onKeyDown={(event) => moveTab(event, index, architectureProjects.length, setActive, "arch-project-tab")}
            key={item.name}
          >
            <span>0{index + 1}</span><strong>{item.name}</strong><small>{item.label} / {item.location}</small>
          </button>
        ))}
      </div>
      <article key={active} className="arch-explorer-panel" id="arch-project-panel" role="tabpanel" aria-labelledby={`arch-project-tab-${active}`}>
        <div className="arch-explorer-media">
          {project.motion ? (
            <><img src={project.image} alt={project.alt} /><video key={project.motion} autoPlay muted loop playsInline preload="metadata" poster={project.image} aria-hidden="true"><source src={project.motion} type="video/mp4" /></video></>
          ) : <img src={project.image} alt={project.alt} />}
          <span>PROJECT / 0{active + 1}</span>
          <h3>{project.name}</h3>
          <p>{project.summary}</p>
        </div>
        <div className="arch-explorer-facts">
          {project.facts.map(([term, value], index) => <div key={term}><span>0{index + 1} / {term}</span><strong>{value}</strong></div>)}
          <a href="#case-study">למקרה הבוחן המלא ←</a>
        </div>
      </article>
    </section>
  );
}

const dentalVisitOptions: ChoiceOption[] = [
  { value: "בדיקה כללית", label: "בדיקה כללית", note: "45 דקות · תמונת מצב" },
  { value: "ייעוץ לחיוך", label: "ייעוץ לחיוך", note: "חלופות ותכנון" },
  { value: "חוות דעת נוספת", label: "חוות דעת נוספת", note: "עם החומר הקיים" },
];
const dentalTimeOptions: ChoiceOption[] = [
  { value: "ראשון · 09:30", label: "ראשון", note: "09:30" },
  { value: "שני · 17:00", label: "שני", note: "17:00" },
  { value: "רביעי · 12:30", label: "רביעי", note: "12:30" },
];

export function DentalBookingDemo() {
  const [visit, setVisit] = useState(dentalVisitOptions[0].value);
  const [time, setTime] = useState(dentalTimeOptions[0].value);
  const [confirmed, setConfirmed] = useState(false);
  const changeVisit = (value: string) => { setVisit(value); setConfirmed(false); };
  const changeTime = (value: string) => { setTime(value); setConfirmed(false); };
  const submit = (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); setConfirmed(true); };

  return (
    <section className="dental-appointment dental-booking" id="appointment" aria-labelledby="dental-booking-heading">
      <div className="dental-booking-heading">
        <span>BOOKING DEMO / 03 STEPS</span>
        <h2 id="dental-booking-heading">מתחילים בבדיקה.<br />לא בהחלטה גדולה.</h2>
        <p>דוגמת הזמנה שמבקשת רק את ההחלטות הנחוצות עכשיו, מציגה סיכום לפני פרטים אישיים ומבהירה מה יקרה בהמשך.</p>
        <ol aria-label="שלבי קביעת הבדיקה"><li className="active"><span>01</span>סוג פגישה</li><li><span>02</span>מועד נוח</li><li><span>03</span>אישור פרטים</li></ol>
      </div>
      <form className="dental-booking-form" onSubmit={submit} aria-label="הדגמת קביעת בדיקה">
        <ChoiceGroup legend="מה תרצו לקבוע?" name="dental-visit" options={dentalVisitOptions} value={visit} onChange={changeVisit} />
        <ChoiceGroup legend="איזה מועד מתאים?" name="dental-time" options={dentalTimeOptions} value={time} onChange={changeTime} />
        <aside className="dental-booking-summary" aria-live="polite">
          <span>הסיכום שלכם</span>
          <strong>{visit}</strong>
          <dl><div><dt>מועד</dt><dd>{time}</dd></div><div><dt>משך</dt><dd>45 דקות</dd></div><div><dt>התחייבות</dt><dd>אין</dd></div></dl>
          <button type="submit">{confirmed ? "השלב הבא מוכן ✓" : "ממשיכים לאישור פרטים ←"}</button>
          {confirmed && <p className="concept-demo-success" role="status">הבחירה נשמרה בדוגמה. באתר פעיל, רק עכשיו מבקשים שם וטלפון ושולחים אישור מסודר.</p>}
          <small>הדגמת UX בלבד · לא נקבע תור ולא נאספים פרטים.</small>
        </aside>
      </form>
    </section>
  );
}

const partyOptions: ChoiceOption[] = [
  { value: "2 אורחים", label: "זוג", note: "2 אורחים" },
  { value: "4 אורחים", label: "שולחן", note: "4 אורחים" },
  { value: "6+ אורחים", label: "קבוצה", note: "6+ אורחים" },
];
const eveningOptions: ChoiceOption[] = [
  { value: "הערב", label: "הערב", note: "מקום אחרון" },
  { value: "מחר", label: "מחר", note: "יותר אפשרויות" },
  { value: "סוף השבוע", label: "סוף השבוע", note: "מומלץ להזמין" },
];
const seatingOptions: ChoiceOption[] = [
  { value: "19:00 · בפנים", label: "19:00", note: "בפנים" },
  { value: "20:30 · על הבר", label: "20:30", note: "על הבר" },
  { value: "21:30 · בחוץ", label: "21:30", note: "בחוץ" },
];

export function RestaurantReservationDemo() {
  const [party, setParty] = useState(partyOptions[0].value);
  const [evening, setEvening] = useState(eveningOptions[1].value);
  const [seating, setSeating] = useState(seatingOptions[1].value);
  const [confirmed, setConfirmed] = useState(false);
  const update = (setter: Dispatch<SetStateAction<string>>) => (value: string) => { setter(value); setConfirmed(false); };
  const submit = (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); setConfirmed(true); };

  return (
    <section className="restaurant-reservation-panel restaurant-booking" id="reserve" aria-labelledby="restaurant-booking-heading">
      <div className="restaurant-reservation-heading">
        <span>RESERVATION FLOW / LIVE DEMO</span>
        <h2 id="restaurant-booking-heading">שולחן טוב מתחיל<br />בהזמנה ברורה.</h2>
        <p>במקום טופס ארוך, בוחרים שלוש החלטות קצרות ורואים את כל התנאים לפני שמוסרים פרטים.</p>
      </div>
      <ol className="restaurant-reservation-steps"><li><span>1</span><strong>בוחרים הרכב</strong><small>רק מה שמשנה זמינות</small></li><li><span>2</span><strong>רואים זמן ומיקום</strong><small>בלי הפתעות באישור</small></li><li><span>3</span><strong>מאשרים פרטים</strong><small>רגישויות ונגישות בסוף</small></li></ol>
      <form className="restaurant-booking-form" onSubmit={submit} aria-label="הדגמת שמירת שולחן">
        <div className="restaurant-booking-choices">
          <ChoiceGroup legend="כמה מגיעים?" name="restaurant-party" options={partyOptions} value={party} onChange={update(setParty)} />
          <ChoiceGroup legend="מתי?" name="restaurant-evening" options={eveningOptions} value={evening} onChange={update(setEvening)} />
          <ChoiceGroup legend="איזו שעה?" name="restaurant-seating" options={seatingOptions} value={seating} onChange={update(setSeating)} />
        </div>
        <aside className="restaurant-booking-summary" aria-live="polite">
          <span>NURA / YOUR EVENING</span>
          <strong>{evening}</strong>
          <p>{party}<br />{seating}</p>
          <ul><li>משך שולחן: שעתיים</li><li>רגישויות מוסיפים לפני האישור</li><li>אפשר לעדכן דרך קישור האישור</li></ul>
          <button type="submit">{confirmed ? "השולחן מוכן לאישור ✓" : "ממשיכים לפרטים ←"}</button>
          {confirmed && <p className="concept-demo-success" role="status">הזמן נשמר בדוגמה. באתר פעיל, השלב הבא אוסף פרטי קשר ומציג את מדיניות הביטול לפני האישור.</p>}
          <small>הדגמת UX בלבד · לא נשלחת הזמנה ולא נשמרים פרטים.</small>
        </aside>
      </form>
    </section>
  );
}

const projectTypeOptions: ChoiceOption[] = [
  { value: "בית פרטי", label: "בית פרטי", note: "חדש או שיפוץ" },
  { value: "חלל אירוח", label: "אירוח", note: "מלון או מסעדה" },
  { value: "סביבת עבודה", label: "עבודה", note: "משרד או סטודיו" },
];
const projectStageOptions: ChoiceOption[] = [
  { value: "לפני רכישה", label: "לפני רכישה", note: "בדיקת היתכנות" },
  { value: "תכנון ראשוני", label: "תכנון ראשוני", note: "צרכים וחלופות" },
  { value: "היתר או ביצוע", label: "היתר / ביצוע", note: "תיאום וליווי" },
];
const projectNeedOptions: ChoiceOption[] = [
  { value: "תכנון מלא", label: "תכנון מלא", note: "רעיון עד ביצוע" },
  { value: "חלופות לפני החלטה", label: "חלופות", note: "להשוות כיוונים" },
  { value: "ליווי לביצוע", label: "ליווי", note: "לשמור על הכוונה" },
];

export function ArchitectureInquiryDemo() {
  const [type, setType] = useState(projectTypeOptions[0].value);
  const [stage, setStage] = useState(projectStageOptions[1].value);
  const [need, setNeed] = useState(projectNeedOptions[0].value);
  const [confirmed, setConfirmed] = useState(false);
  const update = (setter: Dispatch<SetStateAction<string>>) => (value: string) => { setter(value); setConfirmed(false); };
  const submit = (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); setConfirmed(true); };

  return (
    <section className="arch-contact arch-inquiry" id="contact" aria-labelledby="arch-inquiry-heading">
      <div className="arch-inquiry-heading">
        <span>PROJECT INQUIRY / START HERE</span>
        <h2 id="arch-inquiry-heading">לפני השיחה,<br />בונים בריף קצר.</h2>
        <p>השאלות הראשונות לא מבקשות לספר הכול. הן עוזרות לסטודיו להבין התאמה ולחזור עם האדם והצעד הנכונים.</p>
      </div>
      <form className="arch-inquiry-form" onSubmit={submit} aria-label="הדגמת בניית בריף לפרויקט">
        <div className="arch-inquiry-choices">
          <ChoiceGroup legend="מה מתכננים?" name="architecture-type" options={projectTypeOptions} value={type} onChange={update(setType)} />
          <ChoiceGroup legend="באיזה שלב?" name="architecture-stage" options={projectStageOptions} value={stage} onChange={update(setStage)} />
          <ChoiceGroup legend="מה צריך מהסטודיו?" name="architecture-need" options={projectNeedOptions} value={need} onChange={update(setNeed)} />
        </div>
        <aside className="arch-inquiry-summary" aria-live="polite">
          <span>KAV / PROJECT BRIEF 01</span>
          <strong>{type}</strong>
          <dl><div><dt>שלב</dt><dd>{stage}</dd></div><div><dt>צורך</dt><dd>{need}</dd></div><div><dt>הצעד הבא</dt><dd>שיחת היכרות ממוקדת</dd></div></dl>
          <button type="submit">{confirmed ? "הבריף לדוגמה מוכן ✓" : "יוצרים בריף לדוגמה ←"}</button>
          {confirmed && <p className="concept-demo-success" role="status">הבריף מוכן. באתר פעיל, רק עכשיו מוסיפים מיקום, טווח שטח ופרטי קשר — בלי להקליד הכול מחדש.</p>}
          <small>הדגמת UX בלבד · לא נשלחת פנייה ולא נשמרים פרטים.</small>
        </aside>
      </form>
    </section>
  );
}
