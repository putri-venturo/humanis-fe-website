import { test } from "@playwright/test";
import path from "path";

const DIR = path.resolve(__dirname, "..", "..", "reports", ".preview");
const PAGES = ["fitur", "harga", "berlangganan", "syarat-ketentuan", "kebijakan-privasi"];

async function shoot(
  browser: import("@playwright/test").Browser,
  slug: string,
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
    reducedMotion: "reduce",
  });
  const page = await ctx.newPage();
  await page.goto(`/${slug}`, { waitUntil: "load" });
  await page.evaluate(() => (document as any).fonts?.ready).catch(() => {});
  await page
    .waitForFunction(
      () => {
        const h = document.querySelector("header");
        if (!h) return false;
        const bg = getComputedStyle(h).backgroundColor;
        return bg && bg !== "rgba(0, 0, 0, 0)" && bg !== "transparent";
      },
      { timeout: 12_000 },
    )
    .catch(() => {});
  await page.waitForTimeout(600);
  await page.screenshot({
    path: path.join(DIR, `${slug}-${label}.png`),
    fullPage: true,
  });
  const overflow = await page.evaluate(
    () =>
      document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  await ctx.close();
  return overflow;
}

for (const slug of PAGES) {
  test(`shots ${slug}`, async ({ browser }) => {
    test.setTimeout(120_000);
    const d = await shoot(browser, slug, "desk", 1280, 900, false);
    const m = await shoot(browser, slug, "mob", 390, 844, true);
    console.log(`${slug} overflow desk=${d} mob=${m}`);
    if (d > 1 || m > 1) throw new Error(`${slug} horizontal overflow desk=${d} mob=${m}`);
  });
}
