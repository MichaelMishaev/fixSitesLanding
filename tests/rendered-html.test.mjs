import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);

async function source(path) {
  return readFile(new URL(path, root), "utf8");
}

test("keeps the customer experience Hebrew and RTL", async () => {
  const [page, layout] = await Promise.all([
    source("app/page.tsx"),
    source("app/layout.tsx"),
  ]);

  assert.match(layout, /<html lang="he" dir="rtl">/);
  assert.match(page, /שלחו אתר לבדיקה/);
  assert.match(page, /המחשה אינטראקטיבית/);
  assert.match(page, /עסק רשום ומדווח/);
  assert.match(page, /חשבונית/);
  assert.match(page, /055-503-0766/);
  assert.match(page, /345287biz@gmail\.com/);
});

test("includes the interactive proof and low-risk trust path", async () => {
  const page = await source("app/page.tsx");

  assert.match(page, /role="tablist"/);
  assert.match(page, /type="range"/);
  assert.match(page, /onInput=/);
  assert.match(page, /aria-label="שינוי ההצגה בין לפני ואחרי"/);
  assert.match(page, /<details>/);
  assert.match(page, /לא צריך סיסמה/);
  assert.match(page, /גישה כשותף/);
  assert.match(page, /אינן מוצגות כעבודות של לקוחות/);
  assert.match(page, /className="scroll-film"/);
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
  assert.match(page, /className="contact-assurances"/);
  assert.match(page, /className="footer-nav"/);
});

test("ships optimized OpenAI images, a lightweight Higgsfield loop, and a reduced-motion poster", async () => {
  const assets = [
    "public/media/hero-studio.webp",
    "public/media/portfolio-board.webp",
    "public/media/studio-loop.optimized.mp4",
    "public/media/scroll-frames/frame-01.webp",
  ];

  const sizes = await Promise.all(assets.map((path) => stat(new URL(path, root))));
  for (const item of sizes.slice(0, 3)) assert.ok(item.size > 50_000);
  assert.ok(sizes[0].size < 300_000);
  assert.ok(sizes[1].size < 300_000);
  assert.ok(sizes[2].size < 1_500_000);
  assert.ok(sizes[3].size > 8_000 && sizes[3].size < 40_000);
});
