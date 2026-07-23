import type { PortfolioCatalogItem } from "./portfolio.types";

export const portfolioCatalog: PortfolioCatalogItem[] = [
  {
    id: "dental", index: "01", title: "LUMA Dental", group: "services", kind: "booking",
    image: "/media/portfolio-dental-poster.webp", accent: "#c9f1df",
    copy: {
      he: { category: "מרפאת שיניים", promise: "להפוך חשש לצעד ראשון רגוע.", interaction: "בחירת צורך · ביקור ראשון · קביעת בדיקה", deliverable: "אתר שירות ומסלול זימון" },
      en: { category: "Dental clinic", promise: "Turn uncertainty into a calm first step.", interaction: "Need finder · first visit · appointment", deliverable: "Service website and booking journey" },
    },
    capabilities: ["websites", "testing", "deployment"], tags: ["Website", "Booking", "RTL"],
  },
  {
    id: "restaurant", index: "02", title: "NURA", group: "experience", kind: "booking",
    image: "/media/portfolio-restaurant-poster.webp", accent: "#ff6b35",
    copy: {
      he: { category: "מסעדת שף", promise: "להפוך אווירה להזמנה ברורה.", interaction: "תפריט · רגע בערב · שמירת שולחן", deliverable: "חוויה דיגיטלית ומערכת הזמנות" },
      en: { category: "Chef restaurant", promise: "Turn atmosphere into a clear reservation.", interaction: "Menu · evening moment · reservation", deliverable: "Digital experience and reservation flow" },
    },
    capabilities: ["websites", "integrations", "deployment"], tags: ["Hospitality", "Booking", "Motion"],
  },
  {
    id: "architecture", index: "03", title: "KAV Architecture", group: "services", kind: "marketing-site",
    image: "/media/portfolio-architecture-poster.webp", accent: "#ff4d2e",
    copy: {
      he: { category: "סטודיו לאדריכלות", promise: "להפוך מורכבות להתאמה מקצועית.", interaction: "פרויקטים · תהליך · בדיקת התאמה", deliverable: "אתר תדמית ומסלול לידים" },
      en: { category: "Architecture studio", promise: "Turn complexity into professional fit.", interaction: "Projects · process · fit check", deliverable: "Portfolio website and lead qualification" },
    },
    capabilities: ["websites", "testing", "deployment"], tags: ["Portfolio", "Lead flow", "CMS"],
  },
  {
    id: "wellness", index: "04", title: "SOMA Studio", group: "experience", kind: "booking",
    image: "/media/portfolio-wellness.webp", accent: "#6a3b45",
    copy: {
      he: { category: "סטודיו לתנועה", promise: "להפוך עומס לבחירת שיעור פשוטה.", interaction: "מטרה · יום · שמירת מקום", deliverable: "מנוע התאמת שיעור והרשמה" },
      en: { category: "Movement studio", promise: "Turn schedule overload into one clear class.", interaction: "Goal · day · reserve a place", deliverable: "Class matcher and reservation flow" },
    },
    capabilities: ["websites", "integrations", "testing"], tags: ["Wellness", "Scheduling", "Personalization"],
  },
  {
    id: "skincare", index: "05", title: "VELA Skin", group: "commerce", kind: "commerce",
    image: "/media/portfolio-skincare.webp", accent: "#d9ff00",
    copy: {
      he: { category: "מותג טיפוח", promise: "להפוך קטלוג לשגרת טיפוח מובנת.", interaction: "צורך · בוקר או ערב · הוספה לשגרה", deliverable: "מסחר חכם ובונה שגרה" },
      en: { category: "Skincare brand", promise: "Turn a catalogue into a clear daily routine.", interaction: "Concern · AM or PM · add routine", deliverable: "Guided commerce and routine builder" },
    },
    capabilities: ["websites", "web-apps", "integrations"], tags: ["Commerce", "Configurator", "Content"],
  },
  {
    id: "advisory", index: "06", title: "NORTH Advisory", group: "services", kind: "workflow",
    image: "/media/portfolio-advisory.webp", accent: "#d9ff00",
    copy: {
      he: { category: "שירות מקצועי", promise: "להפוך שאלה מורכבת לשיחת היכרות ממוקדת.", interaction: "נושא · דחיפות · סיכום לפגישה", deliverable: "אתר מומחיות וטופס חכם" },
      en: { category: "Professional advisory", promise: "Turn a complex question into a focused first call.", interaction: "Topic · urgency · call summary", deliverable: "Expert website and smart intake" },
    },
    capabilities: ["websites", "automation", "integrations"], tags: ["B2B", "Intake", "Automation"],
  },
  {
    id: "hotel", index: "07", title: "MARÉ House", group: "experience", kind: "booking",
    image: "/media/portfolio-hotel.webp", accent: "#b55b3d",
    copy: {
      he: { category: "מלון בוטיק", promise: "להפוך רשימת חדרים להתאמת שהייה רגועה.", interaction: "אווירה · לילות ואורחים · התאמת חדר", deliverable: "אתר אירוח ומנוע התאמה" },
      en: { category: "Boutique hotel", promise: "Turn a room list into a calm stay match.", interaction: "Mood · nights and guests · room match", deliverable: "Hospitality website and stay matcher" },
    },
    capabilities: ["websites", "integrations", "deployment"], tags: ["Hospitality", "Booking", "Editorial"],
  },
  {
    id: "fashion", index: "08", title: "FORM Edit", group: "commerce", kind: "commerce",
    image: "/media/portfolio-fashion.webp", accent: "#3157f1",
    copy: {
      he: { category: "מותג אופנה", promise: "להפוך קולקציה לבחירה אחת עם הקשר.", interaction: "רגע · מידה · הוספה לבחירה", deliverable: "חנות ומנוע סטיילינג" },
      en: { category: "Fashion brand", promise: "Turn a collection into one contextual choice.", interaction: "Moment · size · add to selection", deliverable: "Storefront and styling journey" },
    },
    capabilities: ["websites", "web-apps", "integrations"], tags: ["Commerce", "Styling", "Personalization"],
  },
  {
    id: "real-estate", index: "09", title: "HABITAT Homes", group: "services", kind: "platform",
    image: "/media/portfolio-real-estate.webp", accent: "#48765c",
    copy: {
      he: { category: "נדל״ן למגורים", promise: "להפוך אלפי נכסים להתאמה שאפשר להבין.", interaction: "סגנון חיים · חדרים · הכנת סיור", deliverable: "חיפוש נכסים ומסלול סיור" },
      en: { category: "Residential property", promise: "Turn thousands of listings into one understandable match.", interaction: "Lifestyle · rooms · prepare a tour", deliverable: "Property search and tour workflow" },
    },
    capabilities: ["web-apps", "data-systems", "integrations"], tags: ["Search", "Matching", "CRM"],
  },
  {
    id: "saas", index: "10", title: "ORBIT Ops", group: "services", kind: "dashboard",
    image: "/media/portfolio-saas.webp", accent: "#6dff8f",
    copy: {
      he: { category: "מערכת ניהול SaaS", promise: "להפוך עבודה מפוזרת למרכז שליטה אחד.", interaction: "תצוגה · אוטומציה · טיפול בהתראה", deliverable: "דשבורד, API ואוטומציות" },
      en: { category: "SaaS operations", promise: "Turn scattered work into one operating system.", interaction: "View · automation · resolve an alert", deliverable: "Dashboard, APIs and automations" },
    },
    capabilities: ["web-apps", "dashboards", "automation", "integrations", "data-systems", "testing", "deployment"], tags: ["React", "Node.js", "PostgreSQL"],
  },
  {
    id: "education", index: "11", title: "ATLAS Learn", group: "services", kind: "platform",
    image: "/media/portfolio-education.webp", accent: "#5d72ff",
    copy: {
      he: { category: "פלטפורמת למידה", promise: "להתאים את המסלול ללומד, להורה ולמורה.", interaction: "תפקיד · מסלול · שמירת שיעור", deliverable: "מערכת למידה ופורטלים" },
      en: { category: "Learning platform", promise: "Shape one platform around learners, parents and teachers.", interaction: "Role · pathway · save a lesson", deliverable: "Learning system and role-based portals" },
    },
    capabilities: ["web-apps", "dashboards", "data-systems", "testing", "deployment"], tags: ["Next.js", "RBAC", "Progress"],
  },
  {
    id: "event", index: "12", title: "PULSE Live", group: "experience", kind: "booking",
    image: "/media/portfolio-event.webp", accent: "#ff533d",
    copy: {
      he: { category: "כנס ואירועים", promise: "להוביל מגילוי התוכן לכרטיס נגיש וברור.", interaction: "כרטיס · משתתפים · אישור הדגמה", deliverable: "אתר אירוע והרשמה" },
      en: { category: "Events and conference", promise: "Move from programme discovery to a clear, accessible ticket.", interaction: "Pass · attendees · demo confirmation", deliverable: "Event website and registration flow" },
    },
    capabilities: ["websites", "web-apps", "integrations", "automation", "testing"], tags: ["Tickets", "Payments-ready", "Email"],
  },
  {
    id: "local-service", index: "13", title: "MEND Home", group: "services", kind: "workflow",
    image: "/media/portfolio-local-service.webp", accent: "#ffd34e",
    copy: {
      he: { category: "שירות לבית", promise: "להפוך תקלה לאבחון והצעת מחיר מסודרת.", interaction: "סוג עבודה · דחיפות · סיכום בקשה", deliverable: "קליטת ליד ותפעול שטח" },
      en: { category: "Local home service", promise: "Turn a problem into a structured diagnosis and quote request.", interaction: "Job type · urgency · request summary", deliverable: "Lead intake and field operations" },
    },
    capabilities: ["websites", "web-apps", "automation", "integrations"], tags: ["Intake", "Scheduling", "CRM"],
  },
  {
    id: "nonprofit", index: "14", title: "COMMON Ground", group: "experience", kind: "platform",
    image: "/media/portfolio-nonprofit.webp", accent: "#ff7a59",
    copy: {
      he: { category: "קהילה ועמותה", promise: "להפוך כוונה טובה למסלול התנדבות שאפשר להשלים.", interaction: "תחום · קצב · הרשמת הדגמה", deliverable: "קהילה, תרומות והתנדבות" },
      en: { category: "Community nonprofit", promise: "Turn good intent into a volunteer journey people can complete.", interaction: "Role · cadence · demo signup", deliverable: "Community, donation and volunteer platform" },
    },
    capabilities: ["websites", "web-apps", "automation", "integrations", "data-systems"], tags: ["Community", "Volunteers", "CRM"],
  },
  {
    id: "b2b", index: "15", title: "AXIS Supply", group: "commerce", kind: "commerce",
    image: "/media/portfolio-b2b.webp", accent: "#38d880",
    copy: {
      he: { category: "קונפיגורטור B2B", promise: "להפוך מפרט מורכב להצעה שאפשר להעביר לרכש.", interaction: "יישום · כמות · שמירת מפרט", deliverable: "קטלוג, קונפיגורטור ו-CRM" },
      en: { category: "B2B configurator", promise: "Turn a complex specification into a procurement-ready request.", interaction: "Application · quantity · save spec", deliverable: "Catalogue, configurator and CRM workflow" },
    },
    capabilities: ["web-apps", "automation", "integrations", "data-systems", "testing"], tags: ["TypeScript", "ERP-ready", "Configurator"],
  },
  {
    id: "marketplace", index: "16", title: "FIELD Market", group: "commerce", kind: "marketplace",
    image: "/media/portfolio-marketplace.webp", accent: "#5277ff",
    copy: {
      he: { category: "מרקטפלייס", promise: "להפוך חיפוש עמוס להשוואה קצרה ושימושית.", interaction: "קטגוריה · השוואה · שמירת פריט", deliverable: "חיפוש, השוואה וחשבונות" },
      en: { category: "Marketplace", promise: "Turn crowded discovery into a useful shortlist.", interaction: "Category · compare · save an item", deliverable: "Search, comparison and account features" },
    },
    capabilities: ["web-apps", "data-systems", "integrations", "testing", "deployment"], tags: ["Search", "Ranking", "PostgreSQL"],
  },
  {
    id: "mobile-app", index: "17", title: "DAYMARK", group: "services", kind: "mobile-product",
    image: "/media/portfolio-mobile-app.webp", accent: "#7dff54",
    copy: {
      he: { category: "אפליקציית מובייל / PWA", promise: "לשמור משימות שטח גם כשהחיבור נעלם.", interaction: "מצב רשת · תור פעולות · סנכרון", deliverable: "PWA, אופליין והתראות" },
      en: { category: "Mobile app / PWA", promise: "Keep field work moving when the connection disappears.", interaction: "Network · action queue · sync", deliverable: "PWA, offline state and notifications" },
    },
    capabilities: ["mobile-products", "web-apps", "automation", "integrations", "testing", "deployment"], tags: ["PWA", "IndexedDB", "TypeScript"],
  },
];

export const portfolioProjectById = Object.fromEntries(
  portfolioCatalog.map((project) => [project.id, project]),
) as Record<PortfolioCatalogItem["id"], PortfolioCatalogItem>;
