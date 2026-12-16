"use client";
import { useState } from "react";
import { calculate, inputs, type Costs } from "../../lib/costs";
const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});
export function Calculator() {
  const [values, set] = useState<Costs | null>(null);
  const r = values && calculate(values);
  return (
    <div className="workbench">
      <div>
        <h2>One month of operations</h2>
        <p>
          Use a representative month. Enter zero for unused categories. Exclude
          labor or deductions already counted in another field. Your numbers
          stay in this tab.
        </p>
        <form
          method="dialog"
          onReset={() => set(null)}
          onChange={() => set(null)}
          onSubmit={(e) => {
            e.preventDefault();
            const data = new FormData(e.currentTarget);
            set(
              Object.fromEntries(
                inputs.map(([key]) => [key, Number(data.get(key))]),
              ) as Costs,
            );
            requestAnimationFrame(() =>
              document.getElementById("estimate")?.focus(),
            );
          }}
        >
          {inputs.map(([key, label, max]) => (
            <label key={key}>
              {label}
              <input
                required
                type="number"
                step={key === "errors" ? 1 : 0.01}
                min="0"
                max={max}
                name={key}
                inputMode={key === "errors" ? "numeric" : "decimal"}
              />
            </label>
          ))}
          <div className="controls">
            <button className="btn">Calculate estimate</button>
            <button type="reset" className="plain">
              Reset
            </button>
          </div>
        </form>
      </div>
      <div>
        <div className="panel" id="estimate" role="status" tabIndex={-1}>
          <small>Annual net savings scenario</small>
          {values && r ? (
            <>
              <strong className="metric">{money.format(r.annual)}</strong>
              <p>
                {r.net < 0
                  ? "In this scenario the changes cost more than they save."
                  : "Based on your assumptions, before one-time costs."}
              </p>
              <dl>
                {[
                  ["Reconciliation", r.reconciliation],
                  ["EDI corrections", r.exceptions],
                  ["Deductions", values.deductions],
                  ["Current monthly cost", r.monthly],
                  ["Monthly reduction", r.gross],
                  ["Monthly implementation cost", values.fee],
                  ["Monthly net savings", r.net],
                ].map(([label, n]) => (
                  <div className="row" key={label}>
                    <dt>{label}</dt>
                    <dd>{money.format(Number(n))}</dd>
                  </div>
                ))}
              </dl>
            </>
          ) : (
            <>
              <h2>What could change?</h2>
              <p>
                Enter your current costs and a reduction you want to explore.
                Try a conservative estimate first.
              </p>
            </>
          )}
        </div>
        <h3>How the estimate works</h3>
        <p>
          Monthly costs equal hours × hourly cost, plus errors × correction
          cost, plus deductions. Multiply the total by your reduction
          percentage, subtract monthly implementation costs and multiply by 12.
        </p>
        <p>
          Results assume the same volume each month. Time saved may free staff
          capacity without reducing payroll. This estimate excludes one-time
          setup costs and does not guarantee savings.
        </p>
      </div>
    </div>
  );
}
const investigation = [
  [
    "Compare the shipment",
    "The ASN reports 100 cases. The warehouse closed the shipment at 96. Check that the item, purchase order and units match before changing anything.",
  ],
  [
    "Trace the four cases",
    "The pick log shows 100 cases requested and four unavailable. The final warehouse export correctly lists 96. The outbound map read the ordered quantity instead of the shipped quantity.",
  ],
  [
    "Test the changed mapping",
    "Use the confirmed shipment quantity for this partner’s test record. Hold the notice if confirmation is missing. Check a full shipment and a short shipment before releasing the change.",
  ],
  [
    "Verify the correction",
    "The simulated notice now matches all 96 shipped cases. The order still shows 100 requested. Review the four remaining cases with the customer and follow the partner’s replacement procedure if a notice was already sent.",
  ],
];
export function Demo() {
  const [step, set] = useState(0);
  return (
    <div className="workbench">
      <div className="panel">
        <small>Simulated shipment</small>
        <h2>S-104</h2>
        <p>
          PO 7821 · Item LG-017
          <br />
          Leafy greens · Cases
        </p>
        <p>No real orders are changed or transmitted.</p>
      </div>
      <div aria-live="polite">
        <small>Investigation / {step + 1} of 4</small>
        <h2>{investigation[step][0]}</h2>
        {[
          ["Purchase order", 100],
          ["Warehouse shipment", 96],
          ["ASN · X12 856", step === 3 ? 96 : 100],
        ].map(([label, n]) => (
          <div className="bars" key={label}>
            <b>
              {label} · {n} cases
            </b>
            <div style={{ width: n + "%" }} />
          </div>
        ))}
        <p>
          <strong>
            {step === 3
              ? "Match · 0 cases difference"
              : "Mismatch · 4 cases overreported"}
          </strong>
        </p>
        <p>{investigation[step][1]}</p>
        <div className="controls">
          <button className="btn" onClick={() => set((step + 1) % 4)}>
            {
              [
                "Investigate mismatch",
                "Review correction",
                "Run simulated check",
                "Replay demo",
              ][step]
            }
          </button>
          {step > 0 && (
            <button className="plain" onClick={() => set(step - 1)}>
              Back
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
