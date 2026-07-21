import assert from "node:assert/strict";
import { readdir, readFile, stat } from "node:fs/promises";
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
  assert.match(page, /שלחו אתר לבדיקה ראשונית/);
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
  assert.match(page, /prefers-reduced-motion/);
  assert.match(page, /בודקים את מה שהלקוח רואה/);
  assert.match(page, /מוסרים הוכחה לפני ואחרי/);
});

test("ships optimized OpenAI images and a real Higgsfield video", async () => {
  const assets = [
    "public/media/hero-studio.webp",
    "public/media/portfolio-board.webp",
    "public/media/studio-loop.mp4",
  ];

  const sizes = await Promise.all(assets.map((path) => stat(new URL(path, root))));
  for (const item of sizes) assert.ok(item.size > 50_000);
  assert.ok(sizes[0].size < 300_000);
  assert.ok(sizes[1].size < 300_000);
  assert.ok(sizes[2].size < 5_000_000);

  const frames = (await readdir(new URL("public/media/scroll-frames/", root)))
    .filter((name) => /^frame-\d{2}\.webp$/.test(name))
    .sort();
  assert.equal(frames.length, 20);
  const frameSizes = await Promise.all(frames.map((name) => stat(new URL(`public/media/scroll-frames/${name}`, root))));
  for (const item of frameSizes) assert.ok(item.size > 8_000 && item.size < 40_000);
});
