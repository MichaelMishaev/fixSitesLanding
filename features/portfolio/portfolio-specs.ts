import type { ProgrammaticProjectSpec } from "./portfolio.types";

const l = (he: string, en: string) => ({ he, en });

export const programmaticProjectSpecs: Record<ProgrammaticProjectSpec["id"], ProgrammaticProjectSpec> = {
  saas: {
    id: "saas", code: "OPS / 10", theme: "terminal",
    hero: {
      eyebrow: "OPERATIONS / AUTOMATION / CONTROL",
      title: l("מערכת שלא רק מציגה עבודה.", "A system that doesn’t just display work."),
      accent: l("היא מקדמת אותה.", "It moves it forward."),
      description: l("מרכז שליטה לצוות: משתמשים, תהליכים, התראות ואוטומציות באותו הקשר.", "One operating surface for users, workflows, alerts and automations."),
    },
    workflow: {
      title: l("מרכז שליטה שמגיב לבחירה", "An operating centre that responds"),
      description: l("החליפו תצוגה, בחרו תהליך והריצו פעולת הדגמה. כל מצב מסביר מה השתנה.", "Switch the lens, choose a workflow and run a demo action. Every state explains what changed."),
      primaryOptions: [
        { id: "overview", label: l("סקירה", "Overview"), detail: l("בריאות המערכת", "System health") },
        { id: "customers", label: l("לקוחות", "Customers"), detail: l("מסע ופעילות", "Journey and activity") },
        { id: "automation", label: l("אוטומציות", "Automations"), detail: l("תורים והרצות", "Queues and runs") },
      ],
      secondaryOptions: [
        { id: "triage", label: l("מיון פניות", "Lead triage") },
        { id: "handoff", label: l("העברה לצוות", "Team handoff") },
        { id: "report", label: l("דו״ח יומי", "Daily report") },
      ],
      states: [
        { id: "ready", label: l("מוכן", "Ready"), description: l("כל התלויות עברו בדיקה.", "All dependencies passed checks.") },
        { id: "running", label: l("בריצה", "Running"), description: l("הפעולה מדמה תור רקע.", "The action simulates a background queue.") },
        { id: "complete", label: l("הושלם", "Complete"), description: l("נוצר תיעוד הדגמה, ללא שינוי חיצוני.", "A demo audit trail was created; no external state changed.") },
      ],
      action: l("הריצו אוטומציית הדגמה", "Run demo automation"), reset: l("איפוס המערכת", "Reset system"),
      completion: l("הריצה הסתיימה ונשמרה ביומן הדגמה מקומי.", "The run completed and was recorded in a local demo log."),
    },
    system: {
      title: l("מממשק למערכת אמיתית", "From interface to a real system"),
      description: l("Frontend, הרשאות, API, בסיס נתונים, תורים, בדיקות ופריסה — כמוצר אחד.", "Frontend, access control, APIs, data, queues, tests and deployment—as one product."),
      capabilities: [
        { code: "01", title: l("מוצר והרשאות", "Product and access"), detail: l("מסכים לפי תפקיד, מצבים ריקים ושגיאות.", "Role-based surfaces, empty states and errors.") },
        { code: "02", title: l("API ואינטגרציות", "APIs and integrations"), detail: l("שירותים חיצוניים, webhooks ועבודות רקע.", "External services, webhooks and background jobs.") },
        { code: "03", title: l("איכות ותפעול", "Quality and operations"), detail: l("בדיקות, ניטור, לוגים ופריסה מבוקרת.", "Tests, monitoring, logs and controlled deployment.") },
      ],
    },
    nextProjectId: "education",
  },
  education: {
    id: "education", code: "LEARN / 11", theme: "academy",
    hero: {
      eyebrow: "LEARNING / ROLES / PROGRESS",
      title: l("אותו תוכן.", "One learning system."),
      accent: l("שלושה מסלולים אנושיים.", "Three human perspectives."),
      description: l("לומד, הורה ומורה מקבלים פעולה מרכזית אחרת — בלי לאבד את תמונת ההתקדמות.", "Learners, parents and teachers each get the right next action without losing the progress story."),
    },
    workflow: {
      title: l("החליפו תפקיד וראו את המוצר משתנה", "Change roles and watch the product adapt"),
      description: l("בחרו מי נכנס, איזה מסלול מעניין אותו ומהו הצעד הבא ששומרים.", "Choose who is entering, the pathway they need and the next step to save."),
      primaryOptions: [
        { id: "learner", label: l("לומד", "Learner"), detail: l("להמשיך מהנקודה הנכונה", "Continue from the right point") },
        { id: "parent", label: l("הורה", "Parent"), detail: l("להבין מגמה, לא רק ציון", "Understand progress, not just scores") },
        { id: "teacher", label: l("מורה", "Teacher"), detail: l("לזהות מי צריך עזרה", "See who needs support") },
      ],
      secondaryOptions: [
        { id: "math", label: l("חשיבה מתמטית", "Math reasoning") },
        { id: "language", label: l("שפה וקריאה", "Language and reading") },
        { id: "science", label: l("מדעים וסקרנות", "Science and inquiry") },
      ],
      states: [
        { id: "ready", label: l("מסלול פתוח", "Path ready"), description: l("המערכת מציגה את הצעד המתאים לתפקיד.", "The system shows the next step for this role.") },
        { id: "running", label: l("שומר שיעור", "Saving lesson"), description: l("העדפה נשמרת בהדגמה בלבד.", "The preference is saved only in this demo.") },
        { id: "complete", label: l("נשמר להמשך", "Saved for later"), description: l("אפשר לחזור בדיוק לנקודה הזו.", "The learner can return to this exact point.") },
      ],
      action: l("שמרו את השיעור הבא", "Save the next lesson"), reset: l("התחילו מחדש", "Start again"),
      completion: l("השיעור נוסף למסלול ההדגמה. לא נוצר חשבון.", "The lesson was added to the demo pathway. No account was created."),
    },
    system: {
      title: l("למידה היא מערכת יחסים, לא רשימת סרטונים", "Learning is a relationship, not a video list"),
      description: l("מודל תוכן, תפקידים, מעקב התקדמות והודעות מתחברים למסלול עקבי.", "Content models, roles, progress and notifications connect into one coherent journey."),
      capabilities: [
        { code: "01", title: l("פורטלים לפי תפקיד", "Role-based portals"), detail: l("הקשר אחר ללומד, הורה וצוות.", "Different context for learners, parents and staff.") },
        { code: "02", title: l("מנוע התקדמות", "Progress engine"), detail: l("מצבים, רצפים והמלצה לצעד הבא.", "States, sequences and next-step guidance.") },
        { code: "03", title: l("נגישות ואיכות", "Accessibility and quality"), detail: l("מקלדת, קוראי מסך ובדיקות מסע.", "Keyboard, screen-reader and journey testing.") },
      ],
    },
    nextProjectId: "event",
  },
  event: {
    id: "event", code: "LIVE / 12", theme: "festival",
    hero: {
      eyebrow: "PROGRAMME / TICKETS / ACCESS",
      title: l("התרגשות של אירוע.", "The energy of a live event."),
      accent: l("בהרשמה שלא מפריעה לה.", "A registration flow that keeps it alive."),
      description: l("מהתוכן שמסקרן ועד כרטיס הדגמה ברור, כולל העדפות נגישות.", "From an interesting programme to a clear demo pass, including accessibility preferences."),
    },
    workflow: {
      title: l("בנו כרטיס לאירוע", "Build an event pass"),
      description: l("בחרו סוג כרטיס, הרכב והעדפת נגישות. אין חיוב ואין שליחת פרטים.", "Choose a pass, group and accessibility preference. Nothing is charged or submitted."),
      primaryOptions: [
        { id: "day", label: l("כרטיס יום", "Day pass"), detail: l("יום תוכן מלא", "One full programme day") },
        { id: "weekend", label: l("סוף שבוע", "Weekend"), detail: l("כל הבמות", "Every stage") },
        { id: "stream", label: l("צפייה מרחוק", "Stream"), detail: l("גישה דיגיטלית", "Digital access") },
      ],
      secondaryOptions: [
        { id: "solo", label: l("משתתף אחד", "One attendee") },
        { id: "pair", label: l("זוג", "Two attendees") },
        { id: "team", label: l("צוות קטן", "Small team") },
      ],
      states: [
        { id: "ready", label: l("בחירה פתוחה", "Selection open"), description: l("אפשר לערוך לפני אישור.", "Everything can be edited before review.") },
        { id: "running", label: l("מכין סיכום", "Preparing summary"), description: l("הכרטיס וההעדפות מתחברים.", "Pass and preferences are being combined.") },
        { id: "complete", label: l("כרטיס הדגמה מוכן", "Demo pass ready"), description: l("אין חיוב ואין הזמנה אמיתית.", "No charge or real booking was made.") },
      ],
      action: l("הכינו כרטיס הדגמה", "Prepare demo pass"), reset: l("בחרו כרטיס אחר", "Choose another pass"),
      completion: l("כרטיס ההדגמה מוכן לבדיקה ולעריכה. לא בוצע תשלום.", "The demo pass is ready to review and edit. No payment was made."),
    },
    system: {
      title: l("האתר ממשיך לעבוד אחרי שהכרטיס נמכר", "The product keeps working after the pass is selected"),
      description: l("תוכן, כרטוס, הודעות, check-in ומדדי תפעול נשענים על אותה מערכת.", "Content, ticketing, messages, check-in and operational reporting share one system."),
      capabilities: [
        { code: "01", title: l("תוכן ולוח זמנים", "Programme and content"), detail: l("מסלולים, מרצים, שמירות ושינויים.", "Tracks, speakers, saved sessions and updates.") },
        { code: "02", title: l("כרטוס ואינטגרציות", "Ticketing and integrations"), detail: l("תשלום, מייל, QR ו-webhooks מוכנים לחיבור.", "Payment, email, QR and webhook-ready flows.") },
        { code: "03", title: l("יום האירוע", "Event-day operations"), detail: l("check-in, מצב אמת והתראות צוות.", "Check-in, live status and staff alerts.") },
      ],
    },
    nextProjectId: "local-service",
  },
  "local-service": {
    id: "local-service", code: "FIELD / 13", theme: "field",
    hero: {
      eyebrow: "DIAGNOSE / SCHEDULE / DISPATCH",
      title: l("מבעיה בבית.", "From a problem at home."),
      accent: l("לבקשה שהצוות יכול לבצע.", "To a job the team can act on."),
      description: l("קליטה קצרה שמארגנת סוג עבודה, דחיפות והקשר — בלי לבקש פרטים אישיים בהדגמה.", "A short intake that structures the job, urgency and context—without collecting personal details in the demo."),
    },
    workflow: {
      title: l("הכינו בקשת שירות", "Prepare a service request"),
      description: l("בחרו עבודה ודחיפות. המערכת בונה תקציר שימושי במקום טופס כללי.", "Choose a job and urgency. The system builds a useful brief instead of a generic form."),
      primaryOptions: [
        { id: "repair", label: l("תיקון", "Repair"), detail: l("משהו הפסיק לעבוד", "Something stopped working") },
        { id: "install", label: l("התקנה", "Installation"), detail: l("ציוד או מערכת חדשה", "New equipment or system") },
        { id: "inspect", label: l("בדיקה", "Inspection"), detail: l("צריך להבין את המצב", "Understand the issue first") },
      ],
      secondaryOptions: [
        { id: "today", label: l("היום", "Today") },
        { id: "week", label: l("השבוע", "This week") },
        { id: "flexible", label: l("גמיש", "Flexible") },
      ],
      states: [
        { id: "ready", label: l("מוכן לתיחום", "Ready to scope"), description: l("הבקשה כוללת את ההקשר הבסיסי.", "The request has the core context.") },
        { id: "running", label: l("בודק התאמה", "Checking fit"), description: l("הדגמה של התאמת צוות וחלון זמן.", "Simulating crew and time-window matching.") },
        { id: "complete", label: l("תקציר מוכן", "Brief ready"), description: l("אפשר להעביר לבדיקה אנושית.", "It is ready for human review.") },
      ],
      action: l("צרו תקציר בקשה", "Create request brief"), reset: l("איפוס הבקשה", "Reset request"),
      completion: l("נוצר תקציר הדגמה בלבד. לא נשלחו כתובת או פרטי קשר.", "A demo brief was created. No address or contact details were sent."),
    },
    system: {
      title: l("האתר מחובר למה שקורה בשטח", "The website connects to field operations"),
      description: l("ליד, תזמון, הקצאה, סטטוס ותיעוד יכולים לנוע באותו מסלול.", "Lead intake, scheduling, dispatch, status and evidence can move through one workflow."),
      capabilities: [
        { code: "01", title: l("קליטה חכמה", "Structured intake"), detail: l("שאלות משתנות לפי סוג העבודה.", "Questions adapt to the selected job.") },
        { code: "02", title: l("תזמון והקצאה", "Scheduling and dispatch"), detail: l("חלונות זמן, אזורים וזמינות צוות.", "Time windows, areas and crew availability.") },
        { code: "03", title: l("CRM ואוטומציה", "CRM and automation"), detail: l("סטטוסים, הודעות ומעקב לאחר ביקור.", "Statuses, messages and post-visit follow-up.") },
      ],
    },
    nextProjectId: "nonprofit",
  },
  nonprofit: {
    id: "nonprofit", code: "COMMON / 14", theme: "community",
    hero: {
      eyebrow: "CAUSE / PEOPLE / CONTINUITY",
      title: l("כוונה טובה צריכה.", "Good intent needs."),
      accent: l("צעד הבא שאפשר להבין.", "A next step people can understand."),
      description: l("מסלול התנדבות שמכבד זמן, יכולת וקצב — ומבהיר מה קורה אחרי ההרשמה.", "A volunteer journey that respects time, ability and pace—and explains what happens next."),
    },
    workflow: {
      title: l("מצאו דרך להשתתף", "Find a way to contribute"),
      description: l("בחרו תחום וקצב. ההדגמה מחזירה התאמה ומסבירה את שלב ההיכרות.", "Choose a role and cadence. The demo returns a match and explains orientation."),
      primaryOptions: [
        { id: "people", label: l("עם אנשים", "With people"), detail: l("ליווי ומפגש", "Support and meet") },
        { id: "skills", label: l("עם מיומנות", "With a skill"), detail: l("עיצוב, תוכן או טכנולוגיה", "Design, content or technology") },
        { id: "behind", label: l("מאחורי הקלעים", "Behind the scenes"), detail: l("ארגון ותפעול", "Organise and operate") },
      ],
      secondaryOptions: [
        { id: "once", label: l("פעם אחת", "One time") },
        { id: "monthly", label: l("פעם בחודש", "Monthly") },
        { id: "weekly", label: l("פעם בשבוע", "Weekly") },
      ],
      states: [
        { id: "ready", label: l("נמצאה התאמה", "Match found"), description: l("התפקיד והציפיות מוצגים מראש.", "Role and expectations are visible upfront.") },
        { id: "running", label: l("מכין היכרות", "Preparing orientation"), description: l("המערכת מרכיבה את הצעד הבא.", "The system is composing the next step.") },
        { id: "complete", label: l("שלב הבא ברור", "Next step clear"), description: l("הרשמת הדגמה בלבד, ללא איסוף מידע.", "Demo signup only; no information was collected.") },
      ],
      action: l("הציגו תכנית היכרות", "Preview orientation plan"), reset: l("נסו התאמה אחרת", "Try another match"),
      completion: l("תכנית ההיכרות מוצגת בהדגמה בלבד. לא נשמר ולא נשלח מידע.", "The orientation plan is a preview only. Nothing was stored or sent."),
    },
    system: {
      title: l("קהילה צריכה תשתית עדינה", "Community needs thoughtful infrastructure"),
      description: l("תוכן, מתנדבים, אירועים, הרשאות ותקשורת נשארים מחוברים.", "Content, volunteers, events, permissions and communication stay connected."),
      capabilities: [
        { code: "01", title: l("מסלולי השתתפות", "Participation journeys"), detail: l("התנדבות, אירועים ותרומות עם הקשר.", "Volunteering, events and donations with context.") },
        { code: "02", title: l("ניהול מתנדבים", "Volunteer operations"), detail: l("קליטה, הכשרה, שיבוץ ושמירת קשר.", "Intake, orientation, scheduling and retention.") },
        { code: "03", title: l("אמון ונגישות", "Trust and accessibility"), detail: l("שפה ברורה, פרטיות ומצבים שקופים.", "Clear language, privacy and transparent states.") },
      ],
    },
    nextProjectId: "b2b",
  },
  b2b: {
    id: "b2b", code: "SPEC / 15", theme: "industrial",
    hero: {
      eyebrow: "CATALOGUE / LOGIC / PROCUREMENT",
      title: l("מוצר מורכב.", "A complex product."),
      accent: l("מפרט שקל להעביר הלאה.", "A specification people can pass on."),
      description: l("קונפיגורטור שמחבר יישום, כמות ודרישות לתקציר רכש ברור.", "A configurator that turns application, quantity and requirements into a procurement-ready brief."),
    },
    workflow: {
      title: l("הרכיבו מפרט", "Configure a specification"),
      description: l("בחרו שימוש והיקף. התוצאה מסבירה התאמה ופותחת מקום לבדיקה מקצועית.", "Choose an application and volume. The result explains fit and leaves room for expert review."),
      primaryOptions: [
        { id: "transfer", label: l("העברת נוזלים", "Bulk transfer"), detail: l("ספיקה רציפה ועמידות", "Continuous flow and durability") },
        { id: "water", label: l("מים ושפכים", "Water & wastewater"), detail: l("תחזוקה וגישה", "Serviceability and access") },
        { id: "food", label: l("עיבוד מזון", "Food processing"), detail: l("ניקוי ותקנים", "Hygiene and standards") },
      ],
      secondaryOptions: [
        { id: "single", label: l("יחידה אחת", "1 unit") },
        { id: "line", label: l("קו ייצור · 6 יחידות", "Production line · 6 units") },
        { id: "plant", label: l("מפעל · 24 יחידות", "Plant rollout · 24 units") },
      ],
      states: [
        { id: "ready", label: l("מפרט פתוח", "Spec open"), description: l("אפשר להשוות דרישות לפני שמירה.", "Requirements can be compared before saving.") },
        { id: "running", label: l("בודק תאימות", "Checking compatibility"), description: l("הדגמת חוקי מוצר ותלויות.", "Simulating product rules and dependencies.") },
        { id: "complete", label: l("מפרט נשמר", "Spec saved"), description: l("תקציר הדגמה ללא הצעת מחיר.", "Demo brief only; no quote was issued.") },
      ],
      action: l("בדקו תאימות", "Check compatibility"), reset: l("הרכיבו מחדש", "Configure again"),
      completion: l("המפרט מוכן לבדיקה מקצועית. הוא אינו הצעת מחיר או התחייבות מלאי.", "The spec is ready for expert review. It is not a quote or inventory commitment."),
    },
    system: {
      title: l("לוגיקה עסקית בתוך חוויה פשוטה", "Business logic inside a usable experience"),
      description: l("קטלוג, חוקים, מחירים, הרשאות ואינטגרציות נבנים סביב תהליך הרכש.", "Catalogue, rules, pricing, permissions and integrations are built around procurement."),
      capabilities: [
        { code: "01", title: l("מודל מוצר", "Product model"), detail: l("וריאציות, תאימות ותלויות.", "Variants, compatibility and dependencies.") },
        { code: "02", title: l("תמחור והרשאות", "Pricing and permissions"), detail: l("חשבונות, קבוצות מחיר ותהליכי אישור.", "Accounts, price groups and approval flows.") },
        { code: "03", title: l("ERP ו-CRM", "ERP and CRM"), detail: l("סנכרון מוצרים, מלאי ולידים.", "Product, inventory and lead synchronisation.") },
      ],
    },
    nextProjectId: "marketplace",
  },
  marketplace: {
    id: "marketplace", code: "FIND / 16", theme: "market",
    hero: {
      eyebrow: "SEARCH / COMPARE / DECIDE",
      title: l("יותר אפשרויות.", "More choice."),
      accent: l("פחות עומס בהחלטה.", "Less decision overload."),
      description: l("מרקטפלייס שמסביר למה תוצאה מתאימה, ומאפשר להשוות בלי לאבד הקשר.", "A marketplace that explains why a result fits and keeps context while comparing."),
    },
    workflow: {
      title: l("חפשו, השוו ושמרו", "Search, compare and save"),
      description: l("בחרו קטגוריה וכוונה. כרטיסי ההשוואה מתעדכנים בלי להמציא דירוג או זמינות.", "Choose a category and intent. Comparison cards update without inventing ratings or availability."),
      primaryOptions: [
        { id: "excavators", label: l("מחפרים", "Excavators"), detail: l("עבודות עפר ותשתית", "Earthworks and infrastructure") },
        { id: "loaders", label: l("מעמיסים", "Loaders"), detail: l("שינוע וחצר", "Material handling and yards") },
        { id: "attachments", label: l("אביזרים", "Attachments"), detail: l("התאמה לצי קיים", "Fit an existing fleet") },
      ],
      secondaryOptions: [
        { id: "delivery", label: l("אספקה מהירה", "Soonest delivery") },
        { id: "cost", label: l("עלות כוללת נמוכה", "Lowest total cost") },
        { id: "fit", label: l("התאמה מיטבית לעבודה", "Best job match") },
      ],
      states: [
        { id: "ready", label: l("3 התאמות", "3 matches"), description: l("התוצאות מסודרות לפי הכוונה שנבחרה.", "Results reflect the selected intent.") },
        { id: "running", label: l("שומר להשוואה", "Saving comparison"), description: l("הבחירה נשמרת מקומית.", "The selection is being saved locally.") },
        { id: "complete", label: l("השוואה מוכנה", "Comparison ready"), description: l("אפשר לחזור ולשנות את המסננים.", "Filters remain editable.") },
      ],
      action: l("שמרו להשוואה", "Save comparison"), reset: l("נקו את ההשוואה", "Clear comparison"),
      completion: l("שלוש התאמות נשמרו בהדגמה בלבד. לא נוצר חשבון.", "Three matches were saved in the demo only. No account was created."),
    },
    system: {
      title: l("חיפוש טוב הוא מוצר בפני עצמו", "Search is a product in its own right"),
      description: l("אינדוקס, סינון, דירוג, חשבונות ומניעת ניצול דורשים תכנון מערכתי.", "Indexing, filtering, ranking, accounts and abuse prevention require system-level design."),
      capabilities: [
        { code: "01", title: l("חיפוש ודירוג", "Search and ranking"), detail: l("שאילתות, facets והסבר התאמה.", "Queries, facets and explainable matching.") },
        { code: "02", title: l("צד היצע וצד ביקוש", "Supply and demand"), detail: l("פרופילים, פרסום, שמירה ופניות.", "Profiles, publishing, saves and enquiries.") },
        { code: "03", title: l("אמון ותפעול", "Trust and operations"), detail: l("דיווח, moderation, audit ומדדי איכות.", "Reporting, moderation, audit and quality signals.") },
      ],
    },
    nextProjectId: "mobile-app",
  },
  "mobile-app": {
    id: "mobile-app", code: "POCKET / 17", theme: "mobile",
    hero: {
      eyebrow: "PWA / OFFLINE / SYNC",
      title: l("העבודה ממשיכה.", "Work keeps moving."),
      accent: l("גם כשהרשת לא.", "Even when the network doesn’t."),
      description: l("אפליקציית שטח שמציגה מצב רשת, שומרת פעולות בתור ומסנכרנת כשהחיבור חוזר.", "A field app that exposes network state, queues actions and syncs when connectivity returns."),
    },
    workflow: {
      title: l("העבירו את האפליקציה לאופליין", "Take the app offline"),
      description: l("בחרו משימה ומצב רשת. הפעולה עוברת לתור ורק אחר כך מסתנכרנת בהדגמה.", "Choose a task and network state. The action enters a queue, then syncs in the demo."),
      primaryOptions: [
        { id: "inspect", label: l("בדיקה", "Inspection"), detail: l("צ׳קליסט ותיעוד", "Checklist and evidence") },
        { id: "handoff", label: l("מסירה", "Handoff"), detail: l("אישור והערה", "Approval and note") },
        { id: "stock", label: l("מלאי", "Inventory"), detail: l("עדכון ספירה", "Update a count") },
      ],
      secondaryOptions: [
        { id: "online", label: l("מחובר", "Online") },
        { id: "weak", label: l("רשת חלשה", "Weak signal") },
        { id: "offline", label: l("אופליין", "Offline") },
      ],
      states: [
        { id: "ready", label: l("מוכן לפעולה", "Ready"), description: l("האפליקציה מסבירה היכן הנתון יישמר.", "The app explains where the data will be stored.") },
        { id: "running", label: l("ממתין לסנכרון", "Queued to sync"), description: l("הפעולה נשמרת מקומית בהדגמה.", "The action is held locally in the demo.") },
        { id: "complete", label: l("סונכרן", "Synced"), description: l("התור התרוקן ומצב המסך עודכן.", "The queue cleared and the interface updated.") },
      ],
      action: l("שמרו פעולה בתור", "Queue demo action"), reset: l("איפוס התור", "Reset queue"),
      completion: l("הפעולה עברה בתור ההדגמה וסונכרנה. לא נשלח מידע לשרת.", "The action moved through the demo queue and synced. No data was sent to a server."),
    },
    system: {
      title: l("מובייל הוא מערכת של מצבים", "Mobile is a system of states"),
      description: l("אחסון מקומי, סנכרון, הרשאות, התראות ובדיקות מכשיר מתוכננים יחד.", "Local storage, sync, permissions, notifications and device testing are designed together."),
      capabilities: [
        { code: "01", title: l("אופליין וסנכרון", "Offline and sync"), detail: l("תור פעולות, retry ופתרון קונפליקטים.", "Action queues, retry and conflict handling.") },
        { code: "02", title: l("יכולות מכשיר", "Device capabilities"), detail: l("מצלמה, מיקום, התראות ושיתוף.", "Camera, location, notifications and sharing.") },
        { code: "03", title: l("בדיקות ופריסה", "Testing and release"), detail: l("מכשירים, רשתות, PWA וגרסאות.", "Devices, networks, PWA and versioning.") },
      ],
    },
    nextProjectId: "saas",
  },
};

export const programmaticProjectIds = Object.keys(programmaticProjectSpecs) as ProgrammaticProjectSpec["id"][];
