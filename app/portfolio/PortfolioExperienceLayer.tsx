"use client";
/* eslint-disable @next/next/no-img-element */

import Link from "next/link";
import { useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { useLanguage } from "../i18n";
import { portfolioCatalog } from "./portfolioCatalog";

type Language = "he" | "en";
type Localized = Record<Language, string>;
type Chapter = {
  label: Localized;
  eyebrow: string;
  title: Localized;
  body: Localized;
  points: [Localized, Localized, Localized];
};
type Story = {
  anchor: string;
  kicker: string;
  heading?: Localized;
  headingAccent?: Localized;
  chapters: Chapter[];
};

const l = (he: string, en: string): Localized => ({ he, en });

const storyData: Record<string, Story> = {
  dental: {
    anchor: "#pathfinder",
    kicker: "CARE PATH / 03",
    chapters: [
      { label: l("החשש", "The worry"), eyebrow: "01 / LISTEN", title: l("מתחילים במה שמטריד, לא ברשימת טיפולים.", "Start with the concern, not a treatment list."), body: l("הממשק נותן מקום לשאלה האמיתית של המבקר ומתרגם אותה לצעד ראשון רגוע וברור.", "The interface gives the visitor’s real concern room, then turns it into one calm, clear first step."), points: [l("בחירת צורך בגובה העיניים", "Plain-language need finder"), l("ציפיות לביקור הראשון", "First-visit expectations"), l("ללא התחייבות לטיפול", "No treatment commitment")] },
      { label: l("הבהירות", "Clarity"), eyebrow: "02 / EXPLAIN", title: l("כל החלטה מקבלת הקשר לפני פעולה.", "Every decision gets context before action."), body: l("שכבות המידע חושפות מה דחוף, מה אפשרי ומה ניתן לדחות — בלי להציף.", "Information layers separate what is urgent, optional, and safe to postpone—without overload."), points: [l("שלבים כתובים", "Written stages"), l("חלופות ועלויות מראש", "Options and costs upfront"), l("סימן עצירה מוסכם", "Agreed pause signal")] },
      { label: l("הצעד הבא", "Next step"), eyebrow: "03 / BOOK", title: l("קובעים בדיקה רק אחרי שיודעים למה לצפות.", "Book only after knowing what to expect."), body: l("הזמנה קצרה מסכמת את הסיבה לפנייה, משך הבדיקה ומה כדאי להביא.", "A short booking flow summarizes the reason, visit length, and what to bring."), points: [l("45 דקות שמורות", "Reserved 45 minutes"), l("סיכום לפני אישור", "Review before confirmation"), l("המשך אנושי וברור", "Clear human follow-up")] },
    ],
  },
  restaurant: {
    anchor: "#menu",
    kicker: "EVENING EDIT / 03",
    chapters: [
      { label: l("האווירה", "The mood"), eyebrow: "01 / ARRIVE", title: l("העמוד מוכר ערב שלם, לא רק שולחן.", "The page sells the whole evening, not just a table."), body: l("תנועה, קצב וטיפוגרפיה מכניסים את המבקר לאווירה עוד לפני שבחר שעה.", "Motion, pacing, and type place the visitor in the atmosphere before a time is selected."), points: [l("סרט אווירה קולנועי", "Cinematic atmosphere film"), l("קצב ערב מוחשי", "Tangible evening rhythm"), l("מידע שימושי בלי לשבור קסם", "Useful details without breaking mood")] },
      { label: l("הטעם", "The taste"), eyebrow: "02 / EXPLORE", title: l("התפריט הופך לסיפור שאפשר לגלות.", "The menu becomes a story to explore."), body: l("סינון לפי רגע ורעב מאפשר להבין את הסגנון בלי לקרוא רשימה אינסופית.", "Filtering by moment and appetite reveals the point of view without an endless list."), points: [l("מנות לפי רגע בערב", "Dishes by evening moment"), l("רגישויות ברורות", "Clear dietary notes"), l("חיבורים בין מנות", "Dish pairings")] },
      { label: l("ההזמנה", "Reservation"), eyebrow: "03 / RESERVE", title: l("מהשראה לאישור בשלושה צעדים.", "From desire to confirmation in three steps."), body: l("תאריך, שעה והעדפה נשארים בהקשר אחד, עם סיכום לפני אישור.", "Date, time, and preference stay in one context, with a review before confirmation."), points: [l("שעות זמינות אמיתיות", "Realistic available times"), l("משך שולחן גלוי", "Visible table duration"), l("אישור שקל לשנות", "Easy-to-change confirmation")] },
    ],
  },
  architecture: {
    anchor: "#projects",
    kicker: "SPATIAL LOGIC / 03",
    chapters: [
      { label: l("הבריף", "The brief"), eyebrow: "01 / FRAME", title: l("לפני התמונות: מנסחים את הבעיה התכנונית.", "Before the images: frame the design problem."), body: l("העבודה מוצגת כהחלטה מקצועית, לא כגלריה דקורטיבית.", "The work is presented as a professional decision, not a decorative gallery."), points: [l("מגבלה מרכזית", "Core constraint"), l("מדד הצלחה", "Success measure"), l("מסגרת תקציב וזמן", "Budget and time frame")] },
      { label: l("המהלך", "The move"), eyebrow: "02 / DESIGN", title: l("כל פרויקט חושף את המהלך ששינה אותו.", "Each project reveals the move that transformed it."), body: l("תכנית, חומר ואור מתחברים להסבר קצר שאפשר להבין גם בלי רקע מקצועי.", "Plan, material, and light connect through a short explanation anyone can follow."), points: [l("חתך ותכנית בהקשר", "Section and plan in context"), l("לפני ואחרי ההחלטה", "Before and after the decision"), l("חומריות מדויקת", "Precise material language")] },
      { label: l("ההתאמה", "The fit"), eyebrow: "03 / QUALIFY", title: l("שיחת הפרויקט מתחילה בהתאמה הדדית.", "The project call begins with mutual fit."), body: l("הטופס מסנן בעדינות ומכין שיחה ממוקדת במקום פנייה כללית.", "The form qualifies gently and prepares a focused conversation instead of a generic lead."), points: [l("סוג והיקף פרויקט", "Project type and scope"), l("מצב תכנון נוכחי", "Current planning stage"), l("ציפיות מהליווי", "Collaboration expectations")] },
    ],
  },
  wellness: {
    anchor: "#classes",
    kicker: "BODY SIGNALS / 03",
    chapters: [
      { label: l("איך מרגישים", "How you feel"), eyebrow: "01 / CHECK IN", title: l("מתחילים מהגוף של היום.", "Begin with how the body feels today."), body: l("במקום שמות שיעורים לא מוכרים, המבקר בוחר אנרגיה, עומס ומטרה.", "Instead of unfamiliar class names, visitors choose energy, load, and intention."), points: [l("בדיקת אנרגיה מהירה", "Quick energy check"), l("עומס מותאם", "Matched intensity"), l("שפה לא שיפוטית", "Non-judgmental language")] },
      { label: l("השיעור", "The class"), eyebrow: "02 / MATCH", title: l("המלצה אחת עם הסבר שאפשר לסמוך עליו.", "One recommendation with a reason to trust it."), body: l("התאמה שקופה מסבירה למה השיעור מתאים ומה מחכה בסטודיו.", "A transparent match explains why the class fits and what to expect in the studio."), points: [l("למה זה מתאים עכשיו", "Why it fits now"), l("מורה ורמת קושי", "Teacher and level"), l("מה צריך להביא", "What to bring")] },
      { label: l("ההרגל", "The ritual"), eyebrow: "03 / RETURN", title: l("שמירה ביומן הופכת ביקור להרגל.", "A calendar save turns a visit into a ritual."), body: l("אישור ההזמנה מציע המשכיות עדינה בלי לדחוף מנוי מוקדם מדי.", "Confirmation offers gentle continuity without pushing a membership too early."), points: [l("שמירה ביומן", "Calendar save"), l("תזכורת מותאמת", "Helpful reminder"), l("הצעת המשך רלוונטית", "Relevant next class")] },
    ],
  },
  skincare: {
    anchor: "#routine",
    kicker: "ROUTINE LAB / 03",
    chapters: [
      { label: l("הצורך", "Concern"), eyebrow: "01 / DIAGNOSE", title: l("הקטלוג נעלם. הצורך מוביל.", "The catalogue disappears. The concern leads."), body: l("מסנן חזותי קצר מחליף גלילה בין עשרות מוצרים דומים.", "A short visual filter replaces scrolling through dozens of similar products."), points: [l("בעיה אחת בכל פעם", "One concern at a time"), l("שאלות בשפה פשוטה", "Plain-language questions"), l("בלי הבטחות רפואיות", "No medical promises")] },
      { label: l("השגרה", "Routine"), eyebrow: "02 / LAYER", title: l("שלושה מוצרים, סדר אחד ברור.", "Three products, one clear order."), body: l("כרטיסי בוקר וערב מסבירים מינון, שכבה וזמן המתנה בדיוק במקום שבו צריך.", "AM and PM cards explain amount, layer, and wait time exactly where needed."), points: [l("סדר שימוש חזותי", "Visual application order"), l("כמות ותדירות", "Amount and frequency"), l("התאמה לבוקר ולערב", "AM and PM fit")] },
      { label: l("הביטחון", "Confidence"), eyebrow: "03 / COMMIT", title: l("לפני הסל: מבינים מה באמת צריך.", "Before the cart: understand what is actually needed."), body: l("הסיכום מבדיל בין בסיס, תוספת ואפשרות להמשך — ומונע קנייה מיותרת.", "The summary separates essentials, add-ons, and later options—preventing unnecessary purchases."), points: [l("ליבה מול תוספת", "Core versus add-on"), l("עלות שגרה מלאה", "Full routine cost"), l("עריכה לפני הוספה", "Edit before adding")] },
    ],
  },
  advisory: {
    anchor: "#fit",
    kicker: "DECISION ROOM / 03",
    chapters: [
      { label: l("המצב", "Situation"), eyebrow: "01 / DEFINE", title: l("שאלה מורכבת מקבלת מסגרת.", "A complex question gets a frame."), body: l("הלקוח בוחר נושא, דחיפות ומה כבר ידוע כדי להתחיל משיחה מדויקת.", "The client selects topic, urgency, and known facts to start with precision."), points: [l("תחום החלטה", "Decision area"), l("חלון זמן", "Time window"), l("בעלי עניין", "Stakeholders")] },
      { label: l("הכיוון", "Direction"), eyebrow: "02 / ORIENT", title: l("מראים איך חושבים לפני שמבקשים אמון.", "Show how the team thinks before asking for trust."), body: l("מפת החלטה קצרה ממחישה את שיטת העבודה בלי לחשוף מידע רגיש.", "A concise decision map demonstrates the method without exposing sensitive details."), points: [l("מה יודעים", "What is known"), l("מה צריך לבדוק", "What needs testing"), l("מה מחליטים קודם", "What gets decided first")] },
      { label: l("השיחה", "The call"), eyebrow: "03 / PREPARE", title: l("הפנייה כבר מגיעה עם תקציר לפגישה.", "The inquiry arrives with a meeting brief."), body: l("המשתמש מקבל סיכום לעריכה; היועץ מקבל הקשר שמקצר את הדרך לערך.", "The user gets an editable summary; the advisor gets context that shortens time to value."), points: [l("תקציר אוטומטי", "Automatic brief"), l("נקודות פתוחות", "Open questions"), l("מטרת פגישה ברורה", "Clear meeting objective")] },
    ],
  },
  hotel: {
    anchor: "#stay",
    kicker: "STAY EDIT / 03",
    chapters: [
      { label: l("מצב רוח", "Mood"), eyebrow: "01 / IMAGINE", title: l("בוחרים איך רוצים להרגיש, לא מספר חדר.", "Choose how you want to feel, not a room number."), body: l("ים, שקט או חיבור לעיר הופכים לנקודת הכניסה להתאמה.", "Sea, stillness, or city connection becomes the entry point to the match."), points: [l("אווירה לפני מפרט", "Mood before specs"), l("רגעים מהשהייה", "Moments from the stay"), l("קצב רגוע ולא מכירתי", "Calm, non-salesy pace")] },
      { label: l("החדר", "Room"), eyebrow: "02 / MATCH", title: l("השוואה קצרה שמסבירה את ההבדל.", "A short comparison that explains the difference."), body: l("רק החדרים הרלוונטיים מוצגים, עם הטרייד־אוף המרכזי של כל בחירה.", "Only relevant rooms appear, with the main trade-off of each choice."), points: [l("מרחב, אור ושקט", "Space, light, and quiet"), l("מה כלול במחיר", "What is included"), l("המלצה לפי ההרכב", "Group-aware recommendation")] },
      { label: l("השהייה", "The stay"), eyebrow: "03 / PLAN", title: l("האישור ממשיך לתכנון החופשה.", "Confirmation continues into stay planning."), body: l("הגעה, ארוחת בוקר ורגעים מיוחדים נסגרים במקום אחד.", "Arrival, breakfast, and special moments are organized in one place."), points: [l("מסלול הגעה", "Arrival route"), l("בחירת בוקר", "Breakfast preference"), l("תכנון רגע מיוחד", "Plan a special moment")] },
    ],
  },
  fashion: {
    anchor: "#edit",
    kicker: "THE EDIT / 03",
    chapters: [
      { label: l("הרגע", "Occasion"), eyebrow: "01 / STYLE", title: l("מתחילים מהרגע שבו הבגד יחיה.", "Start with the moment the piece will live in."), body: l("עבודה, ערב או סוף שבוע הופכים קולקציה רחבה לעריכה רלוונטית.", "Work, evening, or weekend turns a broad collection into a relevant edit."), points: [l("סינון לפי הקשר", "Context-led filtering"), l("לוקים שלמים", "Complete looks"), l("השראה שאפשר לקנות", "Shoppable inspiration")] },
      { label: l("ההתאמה", "The fit"), eyebrow: "02 / FIT", title: l("מידה הופכת לשיחה ברורה על התאמה.", "Size becomes a clear conversation about fit."), body: l("המודל מסביר גזרה, תחושה והמלצה לפי העדפה — לא רק טבלת סנטימטרים.", "The model explains cut, feel, and preference-based guidance—not only measurements."), points: [l("איך הגזרה יושבת", "How the cut wears"), l("השוואת מידות", "Size comparison"), l("מידע על הדוגמן", "Model context")] },
      { label: l("הבחירה", "Selection"), eyebrow: "03 / CURATE", title: l("הסל מרגיש כמו בחירה, לא כמו מחסן.", "The bag feels curated, not accumulated."), body: l("המשתמש רואה לוק, חלופות ושימוש עתידי לפני ההחלטה.", "The user sees the look, alternatives, and future wear before deciding."), points: [l("תצוגת לוק מלאה", "Full-look preview"), l("פריט חלופי אחד", "One useful alternative"), l("שמירה לעריכה", "Save to edit")] },
    ],
  },
  "real-estate": {
    anchor: "#match",
    kicker: "LIFE MATCH / 03",
    chapters: [
      { label: l("החיים", "Lifestyle"), eyebrow: "01 / PRIORITIZE", title: l("החיפוש מתחיל בחיים שרוצים לנהל.", "The search begins with the life you want to live."), body: l("הליכה, שקט, קהילה ועבודה מהבית קודמים לרשימת פילטרים טכנית.", "Walkability, quiet, community, and remote work come before a technical filter list."), points: [l("סדר עדיפויות אישי", "Personal priorities"), l("פשרות גלויות", "Visible trade-offs"), l("שכונה כהקשר", "Neighborhood as context")] },
      { label: l("הבית", "The home"), eyebrow: "02 / COMPARE", title: l("שלוש התאמות עם סיבה, לא שלושים כרטיסים.", "Three explained matches, not thirty cards."), body: l("כל נכס מציג התאמה, פשרה ושאלה שכדאי לבדוק בסיור.", "Each property shows its fit, trade-off, and one thing to inspect during a tour."), points: [l("ציון התאמה מוסבר", "Explained match score"), l("פשרה מרכזית", "Main trade-off"), l("שאלת סיור", "Tour question")] },
      { label: l("הסיור", "The tour"), eyebrow: "03 / VISIT", title: l("הסיור מגיע מוכן להחלטה.", "The tour arrives ready for a decision."), body: l("מסלול, זמן ושאלות נשמרים יחד כדי להפוך ביקור להשוואה אמיתית.", "Route, time, and questions stay together so a visit becomes a real comparison."), points: [l("מסלול חכם", "Smart route"), l("צ׳קליסט לכל נכס", "Property checklist"), l("סיכום אחרי ביקור", "Post-visit recap")] },
    ],
  },
  saas: {
    anchor: "#experience",
    kicker: "OPERATE / AUTOMATE / VERIFY",
    heading: l("רואים מה זז.", "See what moves."),
    headingAccent: l("ויודעים מה דורש תשומת לב.", "Know what needs attention."),
    chapters: [
      { label: l("תמונה", "Orient"), eyebrow: "01 / SIGNAL", title: l("המסך הראשון עונה: מה דורש פעולה עכשיו?", "The first screen answers: what needs action now?"), body: l("בריאות מערכת, לקוחות ותהליכים מסודרים לפי החלטה — לא לפי מבנה בסיס הנתונים.", "System health, customers, and workflows are ordered around decisions—not the database schema."), points: [l("חריגות לפני ממוצעים", "Exceptions before averages"), l("פעולה מרכזית אחת", "One primary action"), l("הקשר לפי תפקיד", "Role-aware context")] },
      { label: l("הרצה", "Run"), eyebrow: "02 / AUTOMATE", title: l("אוטומציה מסבירה מה היא עומדת לשנות.", "Automation explains what it is about to change."), body: l("בחירה, בדיקות מקדימות ותוצאה נשארות באותו משטח כדי למנוע פעולות עיוורות.", "Selection, preflight checks, and outcome stay on one surface so actions are never blind."), points: [l("בדיקת תלויות", "Dependency preflight"), l("מצב ריצה חי", "Live run state"), l("אפשרות לעצור ולנסות שוב", "Pause and retry path")] },
      { label: l("תיעוד", "Trace"), eyebrow: "03 / AUDIT", title: l("אחרי הפעולה נשאר סיפור שאפשר לבדוק.", "After the action, a reviewable story remains."), body: l("המערכת מסכמת מי הפעיל, מה השתנה ומה צריך לקרות אחר כך.", "The system summarizes who acted, what changed, and what should happen next."), points: [l("יומן פעולה קריא", "Readable audit trail"), l("בעלות על הצעד הבא", "Clear next-step owner"), l("שחזור ושקיפות", "Recovery and transparency")] },
    ],
  },
  education: {
    anchor: "#experience",
    kicker: "ROLE / PATH / PROGRESS",
    heading: l("מערכת אחת.", "One learning system."),
    headingAccent: l("צעד הבא אחר לכל אדם.", "A different next step for every person."),
    chapters: [
      { label: l("תפקיד", "Role"), eyebrow: "01 / ADAPT", title: l("לומד, הורה ומורה לא צריכים את אותו מסך.", "Learners, parents, and teachers do not need the same screen."), body: l("החוויה משנה שפה, עדיפויות ופעולה ראשית לפי האדם שנכנס.", "The experience changes language, priorities, and the main action for the person entering."), points: [l("המשך שיעור ללומד", "Resume for the learner"), l("מגמה ברורה להורה", "A clear trend for the parent"), l("התערבות מדויקת למורה", "A focused intervention for the teacher")] },
      { label: l("מסלול", "Path"), eyebrow: "02 / GUIDE", title: l("הבחירה הבאה קטנה, ברורה ומחוברת למטרה.", "The next choice is small, clear, and tied to a goal."), body: l("במקום קטלוג קורסים, המערכת ממליצה על פעילות ומסבירה למה היא מתאימה עכשיו.", "Instead of a course catalogue, the system recommends an activity and explains why it fits now."), points: [l("משך צפוי", "Expected duration"), l("רמת קושי גלויה", "Visible difficulty"), l("סיבה להמלצה", "Reason for the recommendation")] },
      { label: l("התקדמות", "Progress"), eyebrow: "03 / RETURN", title: l("התקדמות טובה עוזרת לחזור, לא רק למדוד.", "Good progress helps people return, not merely measure."), body: l("הסיכום שומר את נקודת החזרה ומראה שינוי בשפה אנושית, לא רק באחוזים.", "The summary preserves the return point and describes change in human language, not only percentages."), points: [l("נקודת חזרה מדויקת", "Exact return point"), l("מגמה לאורך זמן", "Trend over time"), l("חיזוק בלי מניפולציה", "Encouragement without manipulation")] },
    ],
  },
  event: {
    anchor: "#experience",
    kicker: "DISCOVER / PASS / ARRIVE",
    heading: l("בונים ציפייה.", "Build anticipation."),
    headingAccent: l("שומרים על הפרטים פשוטים.", "Keep the practical details simple."),
    chapters: [
      { label: l("תכנית", "Discover"), eyebrow: "01 / PROGRAMME", title: l("התוכן מתחיל לפי עניין, לא לפי טבלת שעות.", "Discovery starts with interest, not a timetable grid."), body: l("מסלולים, רגעים מומלצים ושינויים בזמן אמת הופכים תכנית עמוסה למסלול אישי.", "Tracks, recommended moments, and live changes turn a dense programme into a personal route."), points: [l("מסלולים לפי עניין", "Interest-led tracks"), l("שמירת הרצאות", "Saved sessions"), l("התנגשות זמנים גלויה", "Visible schedule conflicts")] },
      { label: l("כרטיס", "Pass"), eyebrow: "02 / CHOOSE", title: l("הכרטיס הנכון מוסבר לפני שמגיעים לתשלום.", "The right pass is explained before checkout."), body: l("השוואה קצרה מראה גישה, מגבלות ומה כלול, עם סיכום שנשאר לעריכה.", "A concise comparison shows access, limits, and inclusions, with an editable summary."), points: [l("מה כלול", "Clear inclusions"), l("נגישות ומלווה", "Accessibility and companion needs"), l("סיכום לפני תשלום", "Review before payment")] },
      { label: l("יום האירוע", "Arrive"), eyebrow: "03 / LIVE", title: l("האתר הופך לכלי שימושי גם אחרי הרכישה.", "The site stays useful after the ticket is bought."), body: l("QR, התראות, מפה ושינויים חיים נשארים זמינים במקום אחד.", "QR access, alerts, maps, and live changes remain available in one place."), points: [l("כניסה מהירה", "Fast check-in"), l("עדכונים רלוונטיים", "Relevant live updates"), l("מסלול נגיש", "Accessible arrival route")] },
    ],
  },
  "local-service": {
    anchor: "#experience",
    kicker: "DIAGNOSE / SCHEDULE / DISPATCH",
    heading: l("הופכים אי־ודאות.", "Turn uncertainty."),
    headingAccent: l("לתקציר עבודה שאפשר לבצע.", "Into a job-ready brief."),
    chapters: [
      { label: l("אבחון", "Diagnose"), eyebrow: "01 / SCOPE", title: l("הלקוח מתאר סימפטום. המערכת בונה הקשר.", "The customer describes a symptom. The system builds context."), body: l("שאלות קצרות משתנות לפי סוג העבודה ומונעות טופס כללי שלא עוזר לאף אחד.", "Short questions adapt to the job type and replace a generic form that helps nobody."), points: [l("שאלה אחת בכל פעם", "One question at a time"), l("רמת דחיפות ברורה", "Clear urgency level"), l("הנחיות בטיחות בזמן אמת", "Immediate safety guidance")] },
      { label: l("תיאום", "Schedule"), eyebrow: "02 / WINDOW", title: l("חלון זמן מוצג עם ציפיות אמיתיות.", "The time window comes with realistic expectations."), body: l("זמינות, משך משוער ומה כדאי להכין מופיעים לפני אישור.", "Availability, estimated duration, and preparation appear before confirmation."), points: [l("חלון הגעה ברור", "Clear arrival window"), l("אומדן לפני פרטים", "Estimate before details"), l("אפשרות לעדכן", "Easy rescheduling")] },
      { label: l("ביצוע", "Dispatch"), eyebrow: "03 / HANDOFF", title: l("הטכנאי מגיע עם הבריף, לא מתחיל מאפס.", "The technician arrives with the brief, not from zero."), body: l("הבקשה הופכת למשימה עם הקשר, ציוד צפוי וסטטוס שהלקוח יכול להבין.", "The request becomes a task with context, likely equipment, and a customer-readable status."), points: [l("תקציר לצוות", "Crew-ready brief"), l("מעקב סטטוס", "Status tracking"), l("סיכום לאחר ביקור", "Post-visit recap")] },
    ],
  },
  nonprofit: {
    anchor: "#experience",
    kicker: "BELONG / MATCH / CONTINUE",
    heading: l("השתתפות משמעותית.", "Make participation meaningful."),
    headingAccent: l("וצעד ראשון אנושי.", "And the first step humane."),
    chapters: [
      { label: l("חיבור", "Connect"), eyebrow: "01 / PURPOSE", title: l("מתחילים במה שחשוב לאדם, לא בצורך הארגוני.", "Begin with what matters to the person, not the organisation chart."), body: l("הסיפור מסביר את ההשפעה ואת גבולות התפקיד לפני בקשת זמן או פרטים.", "The story explains impact and role boundaries before asking for time or details."), points: [l("השפעה מוחשית", "Tangible impact"), l("ציפיות מראש", "Expectations upfront"), l("שפה מכבדת", "Respectful language")] },
      { label: l("התאמה", "Match"), eyebrow: "02 / FIT", title: l("זמן, יכולת וקצב יוצרים התאמה שאפשר לקיים.", "Time, skill, and cadence create a commitment people can keep."), body: l("המערכת מציגה תפקיד אחד מתאים, את ההכשרה ואת האדם שילווה.", "The system presents one suitable role, its orientation, and the person who will support it."), points: [l("קצב השתתפות", "Participation cadence"), l("נגישות ותמיכה", "Access and support"), l("שלב היכרות", "Orientation step")] },
      { label: l("המשכיות", "Continue"), eyebrow: "03 / CARE", title: l("אישור טוב מסביר מה יקרה עכשיו ומתי.", "A good confirmation explains what happens next and when."), body: l("אין הודעת תודה ריקה: יש בעל תפקיד, ציר זמן ודרך פשוטה לשנות החלטה.", "There is no empty thank-you screen: it names an owner, timeline, and easy way to change course."), points: [l("איש קשר ברור", "Named contact"), l("ציר זמן להמשך", "Follow-up timeline"), l("יציאה מכבדת", "Respectful opt-out")] },
    ],
  },
  b2b: {
    anchor: "#experience",
    kicker: "APPLICATION / RULES / REVIEW",
    heading: l("מגדירים בביטחון.", "Configure with confidence."),
    headingAccent: l("מעבירים הלאה בלי לתרגם.", "Share without translation."),
    chapters: [
      { label: l("יישום", "Application"), eyebrow: "01 / CONTEXT", title: l("מתחילים ממה שהמוצר צריך לעשות.", "Start with what the product needs to do."), body: l("סביבה, עומס ותקנים מצמצמים את הקטלוג לפני שהמשתמש פוגש מק״טים.", "Environment, load, and standards narrow the catalogue before the user meets SKUs."), points: [l("שימוש לפני דגם", "Use before model"), l("דרישות קריטיות", "Critical requirements"), l("הנחות עבודה גלויות", "Visible assumptions")] },
      { label: l("חוקים", "Rules"), eyebrow: "02 / VALIDATE", title: l("תאימות נבדקת בזמן הבחירה, לא אחרי שליחת הצעה.", "Compatibility is checked during selection, not after the quote."), body: l("תלויות, חלופות ומגבלות מוצגות לצד ההחלטה כדי למנוע מפרט שבור.", "Dependencies, alternatives, and limits appear beside the decision to prevent a broken specification."), points: [l("בדיקת תאימות", "Compatibility check"), l("חלופה מומלצת", "Recommended alternative"), l("הסבר למגבלה", "Reason for each constraint")] },
      { label: l("בדיקה", "Review"), eyebrow: "03 / HANDOFF", title: l("הסיכום מתאים למהנדס, לרכש ולספק.", "The summary works for engineering, procurement, and the supplier."), body: l("גרסה, כמויות, שאלות פתוחות והאחריות לכל החלטה נשמרות יחד.", "Revision, quantities, open questions, and decision ownership stay together."), points: [l("מפרט בר־שיתוף", "Shareable specification"), l("גרסה ומצב", "Revision and status"), l("פתח לבדיקה מקצועית", "Expert review path")] },
    ],
  },
  marketplace: {
    anchor: "#experience",
    kicker: "INTENT / EVIDENCE / SHORTLIST",
    heading: l("עוזרים להשוות.", "Help people compare."),
    headingAccent: l("בלי לאבד את הסיבה.", "Without losing the why."),
    chapters: [
      { label: l("כוונה", "Intent"), eyebrow: "01 / FIND", title: l("החיפוש מתחיל במה שצריך להשיג.", "Search begins with what someone needs to achieve."), body: l("קטגוריה וכוונה יוצרות תוצאות רלוונטיות לפני שמוסיפים עשרות מסננים.", "Category and intent create relevant results before dozens of filters appear."), points: [l("שאלה ממוקדת", "Focused starting question"), l("מסננים בהקשר", "Contextual filters"), l("תוצאות עם סיבה", "Results with a reason")] },
      { label: l("ראיות", "Evidence"), eyebrow: "02 / COMPARE", title: l("כל הבדל מוצג באותה יחידת השוואה.", "Every difference appears in the same comparison frame."), body: l("התאמה, זמינות ופשרה מרכזית נשארות גלויות בלי דירוג מסתורי.", "Fit, availability, and the main trade-off remain visible without mysterious ranking."), points: [l("קריטריונים עקביים", "Consistent criteria"), l("מקור לכל אות", "Source for each signal"), l("פשרה מרכזית", "Main trade-off")] },
      { label: l("רשימה קצרה", "Shortlist"), eyebrow: "03 / DECIDE", title: l("השמירה יוצרת סביבת החלטה, לא עוד אוסף לבבות.", "Saving creates a decision space, not another pile of hearts."), body: l("שלוש אפשרויות, הערות והקשר החיפוש נשמרים יחד וניתנים לעריכה.", "Three options, notes, and search context stay together and remain editable."), points: [l("שלוש התאמות בלבד", "Only three matches"), l("הערה לכל בחירה", "A note for each option"), l("חזרה למסננים", "Return to filters")] },
    ],
  },
  "mobile-app": {
    anchor: "#experience",
    kicker: "STATUS / QUEUE / RECONCILE",
    heading: l("העבודה נשארת ברורה.", "Keep work visible."),
    headingAccent: l("גם כשהרשת נעלמת.", "Even when the network disappears."),
    chapters: [
      { label: l("מצב", "Status"), eyebrow: "01 / EXPLAIN", title: l("האפליקציה אומרת איפה הנתון יישמר לפני הפעולה.", "The app explains where data will be saved before the action."), body: l("מחובר, חלש או אופליין הם מצבי מוצר עם משמעות, לא רק אייקון קטן.", "Online, weak, and offline are meaningful product states, not a tiny icon."), points: [l("סטטוס בולט", "Prominent status"), l("יכולת זמינה בכל מצב", "Available capability by state"), l("ציפייה לסנכרון", "Sync expectation")] },
      { label: l("תור", "Queue"), eyebrow: "02 / SAVE", title: l("פעולה מקומית מקבלת אישור שאפשר לסמוך עליו.", "A local action gets a confirmation people can trust."), body: l("המשתמש רואה מה נשמר, כמה פעולות ממתינות ומה מותר לעשות עכשיו.", "The user sees what was saved, how many actions are waiting, and what remains safe to do."), points: [l("אישור שמירה מקומית", "Local-save confirmation"), l("מונה תור", "Queue count"), l("המשך עבודה בטוח", "Safe continuation")] },
      { label: l("התאמה", "Reconcile"), eyebrow: "03 / SYNC", title: l("כשהחיבור חוזר, התוצאה מסבירה מה הסתנכרן.", "When connectivity returns, the result explains what synced."), body: l("המערכת מטפלת בנסיונות חוזרים ובקונפליקטים בלי להסתיר את המצב מהאדם בשטח.", "The system handles retries and conflicts without hiding state from the person in the field."), points: [l("מצב סנכרון פר פעולה", "Per-action sync state"), l("טיפול בקונפליקט", "Conflict resolution"), l("היסטוריה מקומית", "Local history")] },
    ],
  },
};

const motionByProject: Record<string, string> = {
  restaurant: "/media/portfolio-restaurant.mp4",
  architecture: "/media/portfolio-architecture.mp4",
  hotel: "/media/portfolio-hotel-motion.mp4",
  fashion: "/media/portfolio-fashion-motion.mp4",
  "real-estate": "/media/portfolio-real-estate-motion.mp4",
};

const detailImageByProject: Record<string, string> = {
  dental: "/media/portfolio-dental-consultation.webp",
};

export function PortfolioExperienceLayer({ projectId, showProjectDeck = true }: { projectId: string; showProjectDeck?: boolean }) {
  const { language } = useLanguage();
  const [active, setActive] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const story = storyData[projectId];
  const project = portfolioCatalog.find((item) => item.id === projectId);
  if (!story || !project) return null;

  const chapter = story.chapters[active];
  const detailImage = detailImageByProject[projectId] ?? project.image;
  const relatedProjects = [
    ...portfolioCatalog.filter((item) => item.id !== projectId && item.group === project.group),
    ...portfolioCatalog.filter((item) => item.id !== projectId && item.group !== project.group),
  ].slice(0, 3);
  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const forward = language === "he" ? "ArrowLeft" : "ArrowRight";
    const backward = language === "he" ? "ArrowRight" : "ArrowLeft";
    let next = index;
    if (event.key === forward) next = (index + 1) % story.chapters.length;
    else if (event.key === backward) next = (index - 1 + story.chapters.length) % story.chapters.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = story.chapters.length - 1;
    else return;
    event.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--spot-x", `${event.clientX - box.left}px`);
    event.currentTarget.style.setProperty("--spot-y", `${event.clientY - box.top}px`);
  };

  return (
    <section
      id={`${projectId}-story`}
      className={`portfolio-experience-layer portfolio-experience--${project.group} portfolio-experience-project--${projectId}`}
      style={{ "--experience-accent": project.accent } as CSSProperties}
      aria-labelledby={`${projectId}-experience-heading`}
    >
      <div className="portfolio-experience-inner">
        <header className="portfolio-experience-heading">
          <span>{story.kicker}</span>
          <p>{language === "he" ? "לחצו כדי לגלות את ההיגיון שמאחורי החוויה" : "Click through the thinking behind the experience"}</p>
          <h2 id={`${projectId}-experience-heading`}>
            {story.heading?.[language] ?? (language === "he" ? "לא רק עיצוב יפה." : "Not just a beautiful page.")}
            <em>{story.headingAccent?.[language] ?? (language === "he" ? "מסע שאפשר להרגיש ולהפעיל." : "A journey you can feel and use.")}</em>
          </h2>
        </header>

        <aside className="portfolio-case-proof" aria-label={language === "he" ? "מה הפרויקט מדגים" : "What this project demonstrates"}>
          <span>{language === "he" ? "הוכחת תיק עבודות" : "Portfolio proof"}</span>
          {story.chapters.map((item, index) => (
            <article key={item.eyebrow}>
              <i>0{index + 1}</i>
              <strong>{item.label[language]}</strong>
              <p>{item.title[language]}</p>
            </article>
          ))}
          <Link href="/#contact">
            {language === "he" ? "בנו מסע כזה לעסק שלכם" : "Build a journey like this"}
            <b aria-hidden="true">{language === "he" ? "←" : "→"}</b>
          </Link>
        </aside>

        <div className="portfolio-experience-tabs" role="tablist" aria-label={language === "he" ? "פרקי החוויה" : "Experience chapters"}>
          {story.chapters.map((item, index) => (
            <button
              key={item.eyebrow}
              ref={(node) => { tabRefs.current[index] = node; }}
              type="button"
              role="tab"
              id={`${projectId}-experience-tab-${index}`}
              aria-selected={active === index}
              aria-controls={`${projectId}-experience-panel`}
              tabIndex={active === index ? 0 : -1}
              onClick={() => setActive(index)}
              onKeyDown={(event) => onKeyDown(event, index)}
            >
              <span>0{index + 1}</span>{item.label[language]}
            </button>
          ))}
        </div>

        <div
          className="portfolio-experience-stage"
          id={`${projectId}-experience-panel`}
          role="tabpanel"
          aria-labelledby={`${projectId}-experience-tab-${active}`}
          onPointerMove={onPointerMove}
          data-chapter={active + 1}
        >
          <div className="portfolio-experience-media" aria-hidden="true">
            {motionByProject[projectId] ? (
              <video autoPlay muted loop playsInline preload="metadata" poster={detailImage}>
                <source src={motionByProject[projectId]} type="video/mp4" />
              </video>
            ) : null}
            <img className={motionByProject[projectId] ? "" : "is-primary"} src={detailImage} alt="" />
            <span className="portfolio-experience-scan">{project.index} / {String(portfolioCatalog.length).padStart(2, "0")}</span>
          </div>
          <article className="portfolio-experience-story" key={`${projectId}-${active}`}>
            <span>{chapter.eyebrow}</span>
            <h3>{chapter.title[language]}</h3>
            <p>{chapter.body[language]}</p>
            <ul>{chapter.points.map((point, index) => <li key={point.en}><i>0{index + 1}</i>{point[language]}</li>)}</ul>
            <a href={story.anchor}>{language === "he" ? "נסו את החוויה הראשית" : "Try the main interaction"} <b aria-hidden="true">{language === "he" ? "←" : "→"}</b></a>
          </article>
        </div>
      </div>

      {showProjectDeck ? (
        <div className="portfolio-project-deck">
          <header>
            <div><span>RELATED WORK / 03</span><h2>{language === "he" ? "הפרויקט הבא, לפי ההיגיון." : "Choose the next relevant world."}</h2></div>
            <Link href="/portfolio">{language === "he" ? "לתיק העבודות המלא" : "View full portfolio"} <b aria-hidden="true">{language === "he" ? "←" : "→"}</b></Link>
          </header>
          <nav aria-label={language === "he" ? "פרויקטים קשורים" : "Related portfolio projects"}>
            {relatedProjects.map((item) => (
              <Link
                href={`/portfolio/${item.id}`}
                key={item.id}
              >
                <img src={item.image} alt="" />
                <span><i>{item.index}</i>{item.copy[language].category}</span>
                <strong>{item.title}</strong>
                <small>{language === "he" ? "פתיחת הפרויקט" : "Open project"}</small>
              </Link>
            ))}
          </nav>
        </div>
      ) : null}
    </section>
  );
}
