export const stages = [
  "Scope and ownership",
  "Lot and supplier records",
  "Retrieval and response",
];
export const checks = [
  [
    "Food list review",
    "Have you compared each product and ingredient in this workflow with the FDA Food Traceability List, including its form?",
    "List the food and form for each item. Review possible matches with a regulatory advisor before mapping data.",
  ],
  [
    "Exemptions",
    "Have you documented which exemptions, if any, apply to this operation?",
    "Ask your advisor to confirm scope and any full or partial exemptions. Record the reasoning and review date.",
  ],
  [
    "Event mapping",
    "Have you mapped the Critical Tracking Events your team performs for this food?",
    "Walk one order from intake to dispatch. Label the applicable events and identify the person responsible at each handoff.",
  ],
  [
    "Traceability plan",
    "Do staff know where to find your current traceability plan and who owns it?",
    "Designate a primary contact and backup. Have both locate the plan, record sources and applicable procedures.",
  ],
  [
    "Required fields",
    "Have you matched the Key Data Elements for each applicable event to fields in your records?",
    "Build an event-by-field table. List the source document or system, owner and format for each field.",
  ],
  [
    "Lot identity",
    "Can you connect a lot code to its source and related records as food moves through your operation?",
    "Follow one lot from the physical label to its source reference. Check for lost leading zeros and truncated codes.",
  ],
  [
    "Partner handoffs",
    "Do you check incoming or outgoing partner records for missing information before accepting the handoff?",
    "Agree on a sample record with one partner. Try an incomplete record and assign someone to handle the correction.",
  ],
  [
    "Quantity reconciliation",
    "Can you account for quantities and units across receiving, inventory and outbound records where relevant?",
    "Compare one transaction across systems. Document how case, pallet and unit quantities convert and investigate differences.",
  ],
  [
    "Record access",
    "Can a backup staff member retrieve records when the usual operator is unavailable?",
    "Ask a second person to retrieve a sample record with their own authorized access. Document unavailable sources.",
  ],
  [
    "Report preparation",
    "Can you produce a sortable electronic spreadsheet for a targeted request when applicable?",
    "Test a sample export with your advisor. Confirm that dates sort correctly and that lot codes survive the export.",
  ],
  [
    "Timed exercise",
    "Have you timed a practice trace from an initial request through review of the assembled records?",
    "Run a mock request for a single lot. Measure elapsed time, missing fields and delays while waiting for partners.",
  ],
  [
    "Corrective action",
    "Do you assign and retest issues found during a trace or partner review?",
    "Give each issue an owner and due date. Repeat the same trace after correction and retain the result.",
  ],
] as const;
export const choices = ["Verified", "Partly", "No", "Unsure"] as const;
export type Answer = (typeof choices)[number];
export function evaluate(answers: readonly Answer[]) {
  if (
    answers.length !== checks.length ||
    checks.some((_, i) => !choices.includes(answers[i]))
  )
    throw Error("Answer every question first.");
  const items = checks.map(([name, question, action], i) => ({
    name,
    question,
    action,
    answer: answers[i],
    stage: stages[Math.floor(i / 4)],
  }));
  const verified = answers.filter((x) => x === "Verified").length;
  const partial = answers.filter((x) => x === "Partly").length;
  const gaps = items.filter((x) => x.answer !== "Verified");
  const score = Math.round(((verified + partial * 0.5) * 100) / items.length);
  return {
    score,
    verified,
    partial,
    gaps,
    items,
    scopeConfirmed: answers[0] === "Verified" && answers[1] === "Verified",
  };
}
export type Result = ReturnType<typeof evaluate>;
export const caution =
  "This self-assessment measures your reported technical practices. It cannot determine whether the rule applies, certify compliance or replace legal advice.";
export const scoring =
  "Verified earns one point, Partly earns half, and No or Unsure earns zero. All 12 checks have equal weight. Unsure means the practice needs confirmation.";
export const followUp =
  "Repeat the exercise with a different supplier or lot and a backup operator. Review the results after any system or partner change.";
