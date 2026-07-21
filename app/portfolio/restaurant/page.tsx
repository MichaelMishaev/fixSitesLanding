import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "NURA Restaurant — Portfolio Concept" };

export default function RestaurantConceptPage() {
  return (
    <main className="concept-page restaurant-page" dir="rtl">
      <aside className="concept-demo-bar" aria-label="הודעת דף קונספט"><span><strong>דף קונספט</strong> · המחשה לתיק עבודות, לא אתר לקוח</span><div className="concept-demo-actions"><Link href="/">חזרה לתיק העבודות</Link><Link href="/#contact">רוצים דף כזה?</Link></div></aside>
      <section className="restaurant-hero" id="top">
        <video className="restaurant-film" autoPlay muted loop playsInline preload="metadata" aria-hidden="true"><source src="/media/portfolio-restaurant.mp4" type="video/mp4" /></video>
        <header className="restaurant-nav"><nav aria-label="ניווט מסעדה"><a href="#menu">תפריט</a><a href="#story">הסיפור</a></nav><strong>NURA</strong><a href="#reserve">שומרים שולחן</a></header>
        <div className="restaurant-copy"><span>מטבח ים־תיכוני · אש פתוחה · תל אביב</span><h1>ערב שמתחיל<em>בביס הראשון.</em></h1><div className="restaurant-bottom"><p>תפריט עונתי שנבנה סביב חומרי גלם מקומיים, אש חיה ושולחן שמזמין להישאר עוד קצת.</p><a className="restaurant-reserve" href="#reserve">שומרים שולחן<small>לערב הקרוב ←</small></a></div></div>
      </section>
      <div className="restaurant-marquee" aria-hidden="true"><div><span>אש פתוחה</span><span>חומרי גלם מקומיים</span><span>תפריט עונתי</span><span>יין טבעי</span><span>אש פתוחה</span><span>חומרי גלם מקומיים</span><span>תפריט עונתי</span><span>יין טבעי</span></div></div>
      <section className="restaurant-menu" id="menu"><div className="restaurant-menu-head"><h2>שלושה רגעים.<br />ארוחה אחת.</h2><p id="story">התפריט משתנה עם השוק, אבל המבנה נשאר פשוט: פתיחה רעננה, מרכז שולחן עמוק וסיום ששווה לחכות לו.</p></div><div className="restaurant-dishes"><article><span>01 · לפתוח</span><h3>עגבנייה חרוכה</h3><p>לאבנה מעושנת, שמן עשבים ולחם חם מהטאבון.</p></article><article><span>02 · לחלוק</span><h3>דג על האש</h3><p>חמאת לימון כבוש, שומר צעיר וציר שקוף.</p></article><article><span>03 · לסיים</span><h3>שוקולד ושמן זית</h3><p>קרם מריר, מלח ים וגלידת וניל מעושן.</p></article></div></section>
      <section className="concept-footer-cta" id="reserve"><h2>זהו דף קונספט. רוצים להפוך מבקרים להזמנות?</h2><Link href="/#contact">בואו נבנה את הדף שלכם ←</Link></section>
    </main>
  );
}
