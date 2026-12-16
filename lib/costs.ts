export const inputs = [
  ["hours", "Reconciliation hours per month", 100000],
  ["rate", "Hourly labor cost ($)", 100000],
  ["errors", "EDI errors per month", 1000000],
  ["perError", "Average correction cost per error ($)", 1000000],
  ["deductions", "Monthly deductions after recoveries ($)", 100000000],
  ["percent", "Assumed reduction across all costs (%)", 100],
  ["fee", "Monthly cost of the proposed changes ($)", 100000000],
] as const;
export type Costs = Record<(typeof inputs)[number][0], number>;
export function calculate(data: Costs) {
  for (const [key, , max] of inputs)
    if (
      !Number.isFinite(data[key]) ||
      data[key] < 0 ||
      data[key] > max ||
      (key === "errors" && !Number.isInteger(data[key]))
    )
      throw Error("Check your inputs.");
  const reconciliation = data.hours * data.rate,
    exceptions = data.errors * data.perError;
  const monthly = reconciliation + exceptions + data.deductions;
  const gross = (monthly * data.percent) / 100,
    net = gross - data.fee;
  return { reconciliation, exceptions, monthly, gross, net, annual: net * 12 };
}
