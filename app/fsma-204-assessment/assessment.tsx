"use client";
import { useState, useRef } from "react";
import {
  stages,
  checks,
  choices,
  evaluate,
  caution,
  scoring,
  followUp,
  type Answer,
} from "../../lib/readiness";
import Form from "../contact/form";
export default function Assessment() {
  const [step, move] = useState(0),
    [answers, set] = useState<Answer[]>([]),
    [busy, wait] = useState(false),
    [error, say] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  function go(n: number) {
    move(n);
    say("");
    requestAnimationFrame(() => {
      heading.current?.focus({ preventScroll: true });
      heading.current?.scrollIntoView({ block: "start" });
    });
  }
  const result = step === 3 ? evaluate(answers) : null;
  return (
    <div className="workbench">
      <aside className="panel">
        <small>{result ? "Your results" : "Your progress"}</small>
        <strong className="metric">
          {result
            ? result.score + "%"
            : answers.filter(Boolean).length + " / 12"}
        </strong>
        <progress
          aria-label="Questions answered"
          max={12}
          value={answers.filter(Boolean).length}
        />
        <ol>
          {stages.map((s, i) => (
            <li key={s} aria-current={step === i ? "step" : undefined}>
              {s}
            </li>
          ))}
        </ol>
        <p>
          {result
            ? scoring
            : "Only mark Verified if you can show a current record or test. If a practice may not apply, choose Unsure and review it with your advisor."}
        </p>
        <p>Your answers stay in this tab. Refreshing clears them.</p>
      </aside>
      <div>
        <h2 ref={heading} tabIndex={-1}>
          {result ? "Your action plan" : stages[step]}
        </h2>
        {result ? (
          <>
            <p>
              <strong>
                {result.verified} of 12 practices verified by you.
              </strong>{" "}
              {result.gaps.length} to review.
            </p>
            <p>{caution}</p>
            {!result.scopeConfirmed && (
              <p className="notice">
                Confirm which foods and activities are covered and review
                possible exemptions with an advisor before committing
                implementation resources.
              </p>
            )}
            <div className="controls">
              <button
                className="btn"
                disabled={busy}
                onClick={async () => {
                  wait(true);
                  say("");
                  try {
                    const { makeReport } = await import("../../lib/report");
                    const bytes = await makeReport(result);
                    const link = document.createElement("a");
                    link.href = URL.createObjectURL(
                      new Blob([new Uint8Array(bytes)], {
                        type: "application/pdf",
                      }),
                    );
                    link.download = "Hawva-readiness.pdf";
                    document.body.append(link);
                    link.click();
                    link.remove();
                    setTimeout(() => URL.revokeObjectURL(link.href), 60000);
                  } catch {
                    say("PDF unavailable. Use Print to save this page.");
                  } finally {
                    wait(false);
                  }
                }}
              >
                {busy ? "Preparing…" : "Download PDF"}
              </button>
              <button className="plain" onClick={() => window.print()}>
                Print
              </button>
              <button className="plain" onClick={() => go(0)}>
                Edit answers
              </button>
              <button
                className="plain"
                onClick={() => {
                  set([]);
                  go(0);
                }}
              >
                Start over
              </button>
            </div>
            <div role="status">{error}</div>
            {result.gaps.length === 0 ? (
              <p>{followUp}</p>
            ) : (
              result.gaps.map(({ name, answer, action }, i) => (
                <div className="finding" key={name}>
                  <small>
                    {i === 0 ? "Start here" : i < 3 ? "Next" : "Follow-up"} /{" "}
                    {answer}
                  </small>
                  <h3>{name}</h3>
                  <p>{action}</p>
                </div>
              ))
            )}
            <div className="consult">
              <h2>Review your results with Hawva</h2>
              <p>
                Request a free 15-minute call. No confidential records or
                credentials, please. We’ll confirm a time by email or phone.
              </p>
              <Form
                food
                summary={
                  "Technical readiness " +
                  result.score +
                  "%. " +
                  (result.gaps.length
                    ? "Review: " +
                      result.gaps.map((x) => x.name).join(", ") +
                      "."
                    : followUp)
                }
              />
            </div>
          </>
        ) : (
          <form
            method="dialog"
            key={step}
            onSubmit={(e) => {
              e.preventDefault();
              go(step + 1);
            }}
          >
            {checks.slice(step * 4, step * 4 + 4).map(([name, q], i) => {
              const index = step * 4 + i;
              return (
                <fieldset key={name}>
                  <legend>
                    {index + 1}. {q}
                  </legend>
                  <div className="choices">
                    {choices.map((c) => (
                      <label key={c}>
                        <input
                          required
                          type="radio"
                          name={"practice" + index}
                          value={c}
                          checked={answers[index] === c}
                          onChange={() => {
                            const next = answers.slice();
                            next[index] = c;
                            set(next);
                          }}
                        />
                        {c}
                      </label>
                    ))}
                  </div>
                </fieldset>
              );
            })}
            <div className="controls">
              {step > 0 && (
                <button
                  type="button"
                  className="plain"
                  onClick={() => go(step - 1)}
                >
                  Back
                </button>
              )}
              <button className="btn">
                {step === 2 ? "See my results" : "Continue →"}
              </button>
            </div>
            <p>{caution}</p>
            <details>
              <summary>How scoring works</summary>
              <p>{scoring}</p>
            </details>
          </form>
        )}
      </div>
    </div>
  );
}
