import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = { title: "NURA Restaurant — Portfolio Concept" };

export default function RestaurantConceptPage() {
  return (
    <main className="concept-page restaurant-page" dir="rtl">
      <div className="concept-progress" aria-hidden="true" />
      <aside className="concept-demo-bar" aria-label="הודעת דף קונספט"><span><strong>דף קונספט</strong> · המחשה לתיק עבודות, לא אתר לקוח</span><div className="concept-demo-actions"><Link href="/">חזרה לתיק העבודות</Link><Link href="/#contact">רוצים דף כזה?</Link></div></aside>
      <section className="restaurant-hero" id="top">
        <video className="restaurant-film" autoPlay muted loop playsInline preload="metadata" aria-hidden="true"><source src="/media/portfolio-restaurant.mp4" type="video/mp4" /></video>
        <header className="restaurant-nav"><nav aria-label="ניווט מסעדה"><a href="#menu">תפריט</a><a href="#story">הסיפור</a></nav><strong>NURA</strong><a href="#reserve">שומרים שולחן</a></header>
        <div className="restaurant-copy"><span>מטבח ים־תיכוני · אש פתוחה · תל אביב</span><h1>ערב שמתחיל<em>בביס הראשון.</em></h1><div className="restaurant-bottom"><p>תפריט עונתי שנבנה סביב חומרי גלם מקומיים, אש חיה ושולחן שמזמין להישאר עוד קצת.</p><a className="restaurant-reserve" href="#reserve">שומרים שולחן<small>לערב הקרוב ←</small></a></div></div>
      </section>
      <div className="restaurant-marquee" aria-hidden="true"><div><span>אש פתוחה</span><span>חומרי גלם מקומיים</span><span>תפריט עונתי</span><span>יין טבעי</span><span>אש פתוחה</span><span>חומרי גלם מקומיים</span><span>תפריט עונתי</span><span>יין טבעי</span></div></div>
      <nav className="concept-journey-nav restaurant-journey-nav" aria-label="קיצורי דרך בדף המסעדה"><span>תכננו את הערב</span><a href="#menu" aria-label="מה אוכלים">תפריט</a><a href="#experience" aria-label="איך הערב מרגיש">האווירה</a><a href="#visit" aria-label="מה חשוב לדעת לפני שמגיעים">מידע</a><a className="journey-nav-cta" href="#reserve" aria-label="שומרים שולחן">הזמנה</a></nav>
      <section className="restaurant-menu" id="menu"><div className="restaurant-menu-head"><h2>שלושה רגעים.<br />ארוחה אחת.</h2><p id="story">התפריט משתנה עם השוק, אבל המבנה נשאר פשוט: פתיחה רעננה, מרכז שולחן עמוק וסיום ששווה לחכות לו.</p></div><div className="restaurant-dishes"><article><Image src="/media/restaurant-tomato.webp" alt="עגבניות חרוכות על לאבנה מעושנת לצד לחם חם" fill unoptimized sizes="(max-width: 640px) calc(100vw - 32px), 31vw" /><span>01 · לפתוח</span><h3>עגבנייה חרוכה</h3><p>לאבנה מעושנת, שמן עשבים ולחם חם מהטאבון.</p></article><article><Image src="/media/restaurant-fish.webp" alt="דג צלוי על האש עם שומר ולימון כבוש" fill unoptimized sizes="(max-width: 640px) calc(100vw - 32px), 31vw" /><span>02 · לחלוק</span><h3>דג על האש</h3><p>חמאת לימון כבוש, שומר צעיר וציר שקוף.</p></article><article><Image src="/media/restaurant-dessert.webp" alt="קינוח שוקולד מריר עם גלידת וניל ושמן זית" fill unoptimized sizes="(max-width: 640px) calc(100vw - 32px), 31vw" /><span>03 · לסיים</span><h3>שוקולד ושמן זית</h3><p>קרם מריר, מלח ים וגלידת וניל מעושן.</p></article></div></section>
      <section className="restaurant-experience" id="experience">
        <div className="restaurant-experience-copy"><span>THE NURA EVENING</span><h2>לא רק מה שמגיע לצלחת.<br /><em>גם הקצב שביניהן.</em></h2><p>העמוד עונה על השאלה שמבקרים באמת שואלים לפני הזמנה: איזה ערב מחכה לנו כאן?</p></div>
        <ol className="restaurant-evening-flow"><li><span>18:30</span><div><strong>דרינק ראשון</strong><p>בר פתוח, מוזיקה נמוכה ומשהו קטן מהמטבח.</p></div></li><li><span>19:00</span><div><strong>הצלחות נפתחות</strong><p>מנות שמגיעות למרכז בקצב שמתאים לשולחן.</p></div></li><li><span>20:30</span><div><strong>האש נרגעת</strong><p>קינוח, כוס אחרונה וזמן להישאר בלי שממהרים אתכם.</p></div></li></ol>
        <div className="restaurant-chef-note"><span>פתק מהמטבח</span><blockquote>״אנחנו לא בונים תפריט סביב מנה אחת. אנחנו בונים ערב שיש לו התחלה, אמצע וסיבה להישאר.״</blockquote><small>שף NURA · טקסט קונספטואלי</small></div>
      </section>
      <section className="restaurant-visit" id="visit">
        <div className="restaurant-visit-title"><span>BEFORE YOU ARRIVE</span><h2>כל מה שצריך לדעת,<br />לפני שיוצאים מהבית.</h2></div>
        <div className="restaurant-visit-grid"><article><span>01</span><h3>שעות ומיקום</h3><p>ערב בלבד · ראשון–שבת<br />מרכז תל אביב · כתובת לדוגמה</p></article><article><span>02</span><h3>רגישויות ותזונה</h3><p>מציינים רגישויות בזמן ההזמנה. הצוות חוזר אם נדרש תיאום נוסף.</p></article><article><span>03</span><h3>נגישות</h3><p>כניסה ושירותים נגישים. אפשר לציין צורך במיקום שולחן מותאם.</p></article><article><span>04</span><h3>קבוצות</h3><p>לשולחנות גדולים מוצע תפריט משותף כדי לשמור על קצב השירות.</p></article></div>
      </section>
      <section className="restaurant-reservation-panel" id="reserve">
        <div className="restaurant-reservation-heading"><span>RESERVATION FLOW</span><h2>שולחן טוב מתחיל<br />בהזמנה ברורה.</h2><p>באתר פעיל, המסלול שומר על שלושה צעדים קצרים ומציג את מדיניות המקום לפני האישור.</p></div>
        <ol className="restaurant-reservation-steps"><li><span>1</span><strong>בוחרים תאריך והרכב</strong><small>בלי לפתוח טופס ארוך</small></li><li><span>2</span><strong>רואים שעות זמינות</strong><small>כולל משך השולחן</small></li><li><span>3</span><strong>מאשרים פרטים</strong><small>רגישויות, נגישות והעדפות</small></li></ol>
        <div className="restaurant-demo-action"><span>הדגמת UX</span><p>ההזמנה אינה פעילה בדף הקונספט.</p><a href="#concept-contact">רוצים מסלול כזה באתר שלכם? ←</a></div>
      </section>
      <section className="restaurant-faq" aria-labelledby="restaurant-faq-heading"><div><span>GOOD TO KNOW</span><h2 id="restaurant-faq-heading">לפני ששומרים שולחן</h2></div><div><details><summary>אפשר לעדכן את מספר האורחים?</summary><p>באתר אמיתי, קישור האישור מאפשר לעדכן את ההזמנה עד למועד שמוגדר במדיניות המקום.</p></details><details><summary>יש אפשרויות צמחוניות?</summary><p>כן, מסמנים העדפה בזמן ההזמנה כדי שהמטבח יוכל להתכונן מראש.</p></details><details><summary>כמה זמן נשמר השולחן?</summary><p>משך השולחן מוצג לצד כל שעה זמינה, לפני האישור — בלי הפתעות אחרי ההזמנה.</p></details></div></section>
      <section className="concept-footer-cta" id="concept-contact"><h2>זהו דף קונספט. רוצים להפוך מבקרים להזמנות?</h2><Link href="/#contact">בואו נבנה את הדף שלכם ←</Link></section>
    </main>
  );
}
