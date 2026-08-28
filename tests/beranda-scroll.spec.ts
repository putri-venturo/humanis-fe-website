import { test } from "@playwright/test";
import path from "path";

const PREVIEW_DIR = path.resolve(__dirname, "..", "..", "reports", ".preview");

async function capture(
  browser: import("@playwright/test").Browser,
  label: string,
  width: number,
  height: number,
  isMobile: boolean,
) {
  const ctx = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: isMobile ? 2 : 1,
    isMobile,
    hasTouch: isMobile,
    reducedMotion: "reduce", // reveal content immediately for evidence shots
  });
  const page = await ctx.newPage();
  await page.goto("/", { waitUntil: "load" });
  await page.evaluate(() => (document as any).fonts?.ready).catch(() => {});
  // wait until a CSS-module class is actually styled (background applied to header)
  await page
    .waitForFunction(
      () => {
        const h = document.querySelector("header");
        if (!h) return false;
        const bg = getComputedStyle(h).backgroundColor;
        return bg && bg !== "rgba(0, 0, 0, 0)" && bg !== "transparent";
      },
      { timeout: 15_000 },
    )
    .catch(() => {});
  await page.waitForTimeout(700);

  const total = await page.evaluate(() => document.body.scrollHeight);
  const step = Math.round(height * 0.85);
  let y = 0;
  let i = 0;
  while (y < total) {
    await page.evaluate((yy) => window.scrollTo({ top: yy, behavior: "auto" }), y);
    await page.waitForTimeout(500);
    await page.screenshot({
      path: path.join(PREVIEW_DIR, `beranda-${label}-${String(i).padStart(2, "0")}.png`),
      fullPage: false,
    });
    y += step;
    i += 1;
    if (i > 26) break;
  }
  // one full-page shot with reduced-motion (everything visible)
  await page.evaluate(() => window.scrollTo({ top: 0 }));
  await page.waitForTimeout(400);
  await page.screenshot({
    path: path.join(PREVIEW_DIR, `beranda-${label}-full.png`),
    fullPage: true,
  });
  await ctx.close();
}

test("capture desktop stepped", async ({ browser }) => {
  test.setTimeout(200_000);
  await capture(browser, "desk", 1280, 800, false);
});

test("capture mobile stepped", async ({ browser }) => {
  test.setTimeout(200_000);
  await capture(browser, "mob", 390, 844, true);
});
