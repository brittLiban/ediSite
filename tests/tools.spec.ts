import { test, expect } from "@playwright/test";
import { PDFDocument } from "pdf-lib";
import { readFileSync } from "node:fs";
import AxeBuilder from "@axe-core/playwright";
test("private answers, downloadable action plan and opt-in", async ({
  page,
  browserName,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  let sent = 0;
  page.on("request", (r) => {
    if (r.method() === "POST") sent++;
  });
  await page.goto("/fsma-204-assessment");
  await page.getByText("Continue →").click();
  await expect(
    page.getByText("1. Have you checked", { exact: false }),
  ).toBeVisible();
  await expect(
    page
      .locator("fieldset")
      .first()
      .getByRole("link", { name: /FDA Food Traceability List/ }),
  ).toHaveAttribute("href", /fda.gov.*food-traceability-list$/);
  for (let i = 0; i < 3; i++) {
    await expect(page.locator("fieldset .kind")).toHaveCount(4);
    await expect(page.getByRole("radio")).toHaveCount(8);
    for (const [j, label] of ["Yes", "No", "Yes", "No"].entries())
      await page
        .locator("fieldset")
        .nth(j)
        .getByLabel(label, { exact: true })
        .check();
    await page
      .getByRole("button", { name: i === 2 ? "See my results" : "Continue →" })
      .click();
  }
  await expect(page.locator(".metric")).toHaveText("50%");
  await expect(page.locator(".consult input[type=checkbox]")).not.toBeChecked();
  expect(sent).toBe(0);
  const download = page.waitForEvent("download", { timeout: 10000 });
  await page.getByText("Download PDF").click();
  const file = await download;
  expect(
    (await PDFDocument.load(readFileSync(await file.path()))).getPageCount(),
  ).toBe(3);
  if (browserName === "chromium") {
    await file.saveAs("evidence/report.pdf");
    const a = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(a.violations.map((v) => v.id)).toEqual([]);
  }
  const payloads: string[] = [];
  await page.route("**/api/consult", async (route) => {
    payloads.push(
      new URLSearchParams(route.request().postData() || "").get("challenge") ||
        "",
    );
    await route.fulfill({ status: 503, json: { error: "Test response" } });
  });
  for (const [name, value] of Object.entries({
    name: "Test",
    company: "Simulated",
    email: "test@example.org",
    industry: "Produce",
    challenge: "Test request",
  }))
    await page.locator(".consult [name=" + name + "]").fill(value);
  await page.getByRole("button", { name: "Request consultation" }).click();
  await expect(page.getByText("Test response")).toBeVisible();
  expect(payloads[0]).toBe("Test request");
  await page.locator(".consult input[type=checkbox]").check();
  await page.getByRole("button", { name: "Request consultation" }).click();
  await expect
    .poll(() => payloads[1])
    .toContain("Yes answers across all checks: 50%");
  await page.getByText("Edit answers").click();
  await expect(
    page.locator("fieldset").first().getByLabel("Yes"),
  ).toBeChecked();
});
test("shipment comparison and sample PDF", async ({ page, request }) => {
  await page.goto("/resources/edi-demo");
  for (const label of [
    "Investigate mismatch",
    "Review correction",
    "Run simulated check",
  ])
    await page.getByRole("button", { name: label }).click();
  await expect(
    page.getByText("Match · 0 cases difference", { exact: true }),
  ).toBeVisible();
  await page.getByText("Replay demo").click();
  await expect(page.getByText("Mismatch · 4 cases overreported")).toBeVisible();
  const res = await request.get("/sample-assessment.pdf");
  expect(res.headers()["content-type"]).toContain("application/pdf");
  expect((await PDFDocument.load(await res.body())).getTitle()).toContain(
    "Simulated",
  );
});
test("calculator handles monthly and annual net", async ({ page }) => {
  await page.goto("/resources/savings-calculator");
  for (const [i, n] of [20, 30, 4, 50, 200, 25, 100].entries())
    await page.locator("input").nth(i).fill(String(n));
  await page.getByText("Calculate estimate").click();
  await expect(page.locator(".metric")).toHaveText("$1,800.00");
  await page.getByText("Reset", { exact: true }).click();
  await expect(page.locator(".metric")).toHaveCount(0);
});
