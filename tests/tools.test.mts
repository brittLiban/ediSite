import test from "node:test";
import assert from "node:assert/strict";
import { calculate } from "../lib/costs.ts";
import { evaluate } from "../lib/readiness.ts";
import { makeReport } from "../lib/report.ts";
import { PDFDocument } from "pdf-lib";
const numbers = {
  hours: 20,
  rate: 30,
  errors: 4,
  perError: 50,
  deductions: 200,
  percent: 25,
  fee: 100,
};
test("monthly estimate keeps deductions separate from labor", () =>
  assert.deepEqual(calculate(numbers), {
    monthly: 1000,
    reconciliation: 600,
    exceptions: 200,
    gross: 250,
    net: 150,
    annual: 1800,
  }));
test("costs can exceed savings", () =>
  assert.equal(calculate({ ...numbers, percent: 0 }).annual, -1200));
test("reject invalid scenarios", () => {
  for (const bad of [
    { rate: -1 },
    { hours: NaN },
    { errors: 0.1 },
    { percent: 101 },
  ])
    assert.throws(() => calculate({ ...numbers, ...bad }));
});
test("scores incomplete or mixed evidence conservatively", () => {
  assert.throws(() => evaluate([]));
  assert.throws(() => evaluate(Array(12).fill("Unsure")));
  assert.equal(
    evaluate(Array(6).fill("Yes").concat(Array(6).fill("No"))).score,
    50,
  );
  assert.equal(evaluate(Array(12).fill("Yes")).gaps.length, 0);
  assert.equal(evaluate(Array(12).fill("No")).scopeConfirmed, false);
});
test("generate all pages for each answer pattern", async () => {
  for (const a of ["Yes", "No"])
    assert.equal(
      (
        await PDFDocument.load(await makeReport(evaluate(Array(12).fill(a))))
      ).getPageCount(),
      3,
    );
});
