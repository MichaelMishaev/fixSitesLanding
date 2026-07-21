"use client";
/* eslint-disable @next/next/no-img-element */

import { useState, type Dispatch, type KeyboardEvent, type SetStateAction } from "react";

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
