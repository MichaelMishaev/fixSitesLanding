export type PortfolioGroup = "services" | "experience" | "commerce";

export type PortfolioCatalogItem = {
  id: string;
  index: string;
  title: string;
  group: PortfolioGroup;
  image: string;
  accent: string;
  copy: {
    he: { category: string; promise: string; interaction: string };
    en: { category: string; promise: string; interaction: string };
  };
};

export const portfolioCatalog: PortfolioCatalogItem[] = [
  {
    id: "dental",
    index: "01",
    title: "LUMA Dental",
    group: "services",
    image: "/media/portfolio-dental-poster.webp",
    accent: "#c9f1df",
    copy: {
      he: { category: "מרפאת שיניים", promise: "להפוך חשש לצעד ראשון רגוע.", interaction: "בחירת צורך · ביקור ראשון · קביעת בדיקה" },
      en: { category: "Dental clinic", promise: "Turn uncertainty into a calm first step.", interaction: "Need finder · first visit · appointment" },
    },
  },
  {
    id: "restaurant",
    index: "02",
    title: "NURA",
    group: "experience",
    image: "/media/portfolio-restaurant-poster.webp",
    accent: "#ff6b35",
    copy: {
      he: { category: "מסעדת שף", promise: "להפוך אווירה להזמנה ברורה.", interaction: "תפריט · רגע בערב · שמירת שולחן" },
      en: { category: "Chef restaurant", promise: "Turn atmosphere into a clear reservation.", interaction: "Menu · evening moment · reservation" },
    },
  },
  {
    id: "architecture",
    index: "03",
    title: "KAV Architecture",
    group: "services",
    image: "/media/portfolio-architecture-poster.webp",
    accent: "#ff4d2e",
    copy: {
      he: { category: "סטודיו לאדריכלות", promise: "להפוך מורכבות להתאמה מקצועית.", interaction: "פרויקטים · תהליך · בדיקת התאמה" },
      en: { category: "Architecture studio", promise: "Turn complexity into professional fit.", interaction: "Projects · process · fit check" },
    },
  },
  {
    id: "wellness",
    index: "04",
    title: "SOMA Studio",
    group: "experience",
    image: "/media/portfolio-wellness.webp",
    accent: "#6a3b45",
    copy: {
      he: { category: "סטודיו לתנועה", promise: "להפוך עומס לבחירת שיעור פשוטה.", interaction: "מטרה · יום · שמירת מקום" },
      en: { category: "Movement studio", promise: "Turn schedule overload into one clear class.", interaction: "Goal · day · reserve a place" },
    },
  },
  {
    id: "skincare",
    index: "05",
    title: "VELA Skin",
    group: "commerce",
    image: "/media/portfolio-skincare.webp",
    accent: "#d9ff00",
    copy: {
      he: { category: "מותג טיפוח", promise: "להפוך קטלוג לשגרת טיפוח מובנת.", interaction: "צורך · בוקר או ערב · הוספה לשגרה" },
      en: { category: "Skincare brand", promise: "Turn a catalogue into a clear daily routine.", interaction: "Concern · AM or PM · add routine" },
    },
  },
  {
    id: "advisory",
    index: "06",
    title: "NORTH Advisory",
    group: "services",
    image: "/media/portfolio-advisory.webp",
    accent: "#d9ff00",
    copy: {
      he: { category: "שירות מקצועי", promise: "להפוך שאלה מורכבת לשיחת היכרות ממוקדת.", interaction: "נושא · דחיפות · סיכום לפגישה" },
      en: { category: "Professional advisory", promise: "Turn a complex question into a focused first call.", interaction: "Topic · urgency · call summary" },
    },
  },
];
