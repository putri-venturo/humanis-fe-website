import { test, expect } from "@playwright/test";
import path from "path";

const PREVIEW_DIR = path.resolve(
  __dirname,
  "..",
  "..",
  "reports",
  ".preview",
);

const REPORTS_DIR = path.resolve(__dirname, "..", "..", "reports");

test.describe("Beranda (/) — Humanis", () => {
  test("konten inti & SEO", async ({ page }) => {
    await page.goto("/", { waitUntil: "load" });

    await expect(page).toHaveTitle(
      "Software HRIS Indonesia All-in-One — Coba Gratis",
    );

    // Hero
    await expect(
      page.getByRole("heading", {
        name: /Kelola HR Lebih Praktis, Tanpa Drama/i,
        level: 1,
      }),
    ).toBeVisible();

    // Problem
    await expect(
      page.getByText(/Administrasi Karyawan Masih Jadi Masalah\?/i),
    ).toBeVisible();

    // ESS flagship
    await expect(
      page.getByRole("heading", {
        name: /Employee Self Service Paling Komplit/i,
      }),
    ).toBeVisible();

    // Pricing — Payroll standalone must say "Hubungi untuk konfirmasi"
    await expect(
      page.getByText(/Hubungi untuk konfirmasi/i).first(),
    ).toBeVisible();

    // CTA final
    await expect(
      page.getByRole("heading", { name: /Transformasi HRD Anda Sekarang/i }),
    ).toBeVisible();

    // Primary CTA points to /berlangganan
    const coba = page.getByRole("link", { name: /Coba Gratis/i }).first();
    await expect(coba).toHaveAttribute("href", /\/berlangganan/);

    // Logo image present with alt+title
    const logo = page.locator('header img[src*="logo-humanis-primary"]').first();
    await expect(logo).toHaveAttribute("alt", /.+/);
    await expect(logo).toHaveAttribute("title", /.+/);

    // JSON-LD present
    const ld = await page.locator('script[type="application/ld+json"]').count();
    expect(ld).toBeGreaterThan(0);

    // No obvious runtime error overlay
    await expect(page.locator("text=Unhandled Runtime Error")).toHaveCount(0);
  });

  test("screenshot desktop 1280x720", async ({ browser }) => {
    const ctx = await browser.newContext({
      viewport: { width: 1280, height: 720 },
      deviceScaleFactor: 1,
    });
    const page = await ctx.newPage();
    await page.goto("/", { waitUntil: "load" });
    await page.waitForTimeout(1200);
    await page.screenshot({
      path: path.join(PREVIEW_DIR, "beranda-desktop.png"),
      fullPage: true,
    });
    await page.screenshot({
      path: path.join(PREVIEW_DIR, "beranda-desktop-fold.png"),
      fullPage: false,
    });
    await ctx.close();
  });

  test("screenshot mobile 375x667", async ({ browser }) => {
    const ctx = await browser.newContext({
      viewport: { width: 375, height: 667 },
      deviceScaleFactor: 2,
      isMobile: true,
      hasTouch: true,
    });
    const page = await ctx.newPage();
    await page.goto("/", { waitUntil: "load" });
    await page.waitForTimeout(1200);
    await page.screenshot({
      path: path.join(PREVIEW_DIR, "beranda-mobile.png"),
      fullPage: true,
    });
    await page.screenshot({
      path: path.join(PREVIEW_DIR, "beranda-mobile-fold.png"),
      fullPage: false,
    });
    await ctx.close();
  });

  test("no horizontal overflow (mobile)", async ({ browser }) => {
    const ctx = await browser.newContext({
      viewport: { width: 375, height: 667 },
      isMobile: true,
      hasTouch: true,
    });
    const page = await ctx.newPage();
    await page.goto("/", { waitUntil: "load" });
    const overflow = await page.evaluate(() => {
      return (
        document.documentElement.scrollWidth -
        document.documentElement.clientWidth
      );
    });
    expect(overflow).toBeLessThanOrEqual(1);
    await ctx.close();
  });

  test("console errors captured", async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    page.on("pageerror", (e) => errors.push(String(e)));
    await page.goto("/", { waitUntil: "load" });
    await page.waitForTimeout(1500);
    // Write to reports for the record
    const fs = await import("fs");
    fs.writeFileSync(
      path.join(REPORTS_DIR, "beranda-console.txt"),
      errors.join("\n") || "(no console errors)",
      "utf-8",
    );
    // Ignore benign favicon 404s / third-party; fail only on app errors
    const appErrors = errors.filter(
      (e) =>
        !/favicon|404|Failed to load resource/i.test(e) &&
        /(TypeError|ReferenceError|is not defined|Cannot read|Hydration)/i.test(
          e,
        ),
    );
    expect(appErrors, appErrors.join("\n")).toHaveLength(0);
  });
});
