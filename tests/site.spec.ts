import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { paths } from "../lib/content";
import { readFileSync } from "node:fs";
test("pages, navigation, metadata, accessibility and geometry", async ({
  page,
  request,
  browserName,
}) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  const titles = new Set(),
    descriptions = new Set(),
    issues: string[] = [];
  for (const path of paths) {
    const route = "/" + path;
    expect(xml).toContain("<loc>http://127.0.0.1:18773" + route + "</loc>");
    const res = await page.goto(route);
    expect(res?.status()).toBe(200);
    expect(res?.headers()["content-security-policy"]).toContain("nonce-");
    expect(res?.headers()["x-robots-tag"]).toContain("noindex");
    await expect(page.locator("h1")).toHaveCount(1);
    titles.add(await page.title());
    descriptions.add(
      await page.locator("meta[name=description]").getAttribute("content"),
    );
    expect(
      new URL((await page.locator("link[rel=canonical]").getAttribute("href"))!)
        .href,
    ).toBe(page.url());
    for (const json of await page
      .locator('script[type="application/ld+json"]')
      .allTextContents())
      for (const item of [JSON.parse(json)].flat())
        expect(item["@type"]).toBeTruthy();
    for (const link of await page
      .locator("a")
      .evaluateAll((as) => as.map((a) => a.getAttribute("href") || "")))
      if (link.startsWith("/") && link !== "/sample-assessment.pdf")
        expect(paths).toContain(link.slice(1).split(/[?#]/)[0]);
    for (const width of browserName === "chromium"
      ? [320, 375, 390, 768, 1024, 1440, 1920]
      : [375, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await page.evaluate(() => document.fonts.ready);
      if (
        await page.evaluate(
          () => document.documentElement.scrollWidth > innerWidth,
        )
      )
        issues.push(route + " overflow " + width);
      if (browserName === "chromium" && [390, 1440].includes(width)) {
        await page.screenshot({
          path:
            "evidence/" +
            (path || "home").replace("/", "-") +
            "-" +
            width +
            ".png",
          fullPage: true,
        });
        const audit = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
          .analyze();
        for (const v of audit.violations)
          issues.push(
            [route, width, v.id, v.impact, v.nodes[0].target].join(" "),
          );
      }
    }
  }
  expect(titles.size).toBe(paths.length);
  expect(descriptions.size).toBe(paths.length);
  expect((await request.get("/unknown")).status()).toBe(404);
  expect(issues).toEqual([]);
});
test("keyboard menu and skip link", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 720 });
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.locator(".skip")).toBeFocused();
  await page.locator(".menu summary").focus();
  await page.keyboard.press("Enter");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/fsma-204/);
});
test("consultation through local SMTP", async ({ page }) => {
  await page.goto("/contact?area=food");
  for (const [k, v] of Object.entries({
    name: "Sam",
    company: "Example Farms",
    email: "sam@example.org",
    industry: "Produce",
  }))
    await page
      .locator("[name=" + k + "]")
      .last()
      .fill(v);
  await page.locator("button").click();
  await expect(page.getByRole("status")).toContainText("accepted for delivery");
  expect(readFileSync("test-results/mail.txt", "utf8")).toContain(
    "Example Farms",
  );
});
test("form rejects foreign origins, bots, malformed data and excessive requests", async ({
  request,
  browserName,
}) => {
  const send = (
    form: Record<string, string>,
    origin = "http://127.0.0.1:18773",
  ) =>
    request.post("/api/consult", {
      form,
      headers: { origin, "x-real-ip": "qa-" + browserName },
    });
  expect((await send({ name: "Sam" }, "https://example.org")).status()).toBe(
    403,
  );
  expect((await send({ website: "spam" })).status()).toBe(400);
  expect((await send({ challenge: "x".repeat(17000) })).status()).toBe(413);
  for (let i = 0; i < 6; i++)
    expect((await send({ name: "Sam" })).status()).toBe(422);
  expect((await send({ name: "Sam" })).status()).toBe(429);
});
