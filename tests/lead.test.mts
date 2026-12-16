import test from "node:test";
import assert from "node:assert/strict";
import { validate } from "../lib/lead.ts";
const good = {
  name: "Alex",
  company: "Test",
  email: "alex@example.org",
  industry: "Produce",
  area: "FSMA 204 readiness",
  method: "Email",
  phone: "",
};
test("allows optional details", () => assert.deepEqual(validate(good), {}));
for (const [field, value] of Object.entries({
  email: "alex@example.org\r\nBcc: spam@example.org",
  company: " ",
  area: "Other",
  method: "Fax",
  challenge: "x".repeat(1201),
  phone: "abc",
}))
  test("rejects invalid " + field, () =>
    assert.ok(Object.keys(validate({ ...good, [field]: value })).length),
  );
test("phone response needs number", () =>
  assert.ok(validate({ ...good, method: "Phone" }).phone));
test("punctuation is not a phone number", () =>
  assert.ok(validate({ ...good, phone: "-------" }).phone));
