export const stages = [
  "Food and traceability plan",
  "Records to keep",
  "Responding to FDA",
];
const scope = "Scope check",
  required = "Required if covered",
  practice = "Recommended";
export const checks = [
  [
    "Food list",
    "Have you checked whether your food is on the FDA Food Traceability List?",
    scope,
    "1.1300",
    "FSMA 204 covers specific foods and forms. For example, the list includes fresh cucumbers. Check ingredients that remain in a listed form, too.",
    "Look up your food and its ingredients on the FDA list. Match the form, such as fresh or frozen.",
  ],
  [
    "Exemptions",
    "Have you checked whether an exemption applies?",
    scope,
    "1.1305",
    "Some foods and businesses qualify for full or partial exemptions. A listed food alone does not settle coverage.",
    "Review the FDA exemptions for your food, business and activities with an advisor.",
  ],
  [
    "Traceability plan",
    "Do you have an up-to-date traceability plan?",
    required,
    "1.1315",
    "The plan must describe how you identify covered foods and where and how you keep records. Other details depend on your operation.",
    "Document your current procedures. Include lot code assignment procedures and farm maps where applicable.",
  ],
  [
    "Point of contact",
    "Does your plan name a contact for traceability questions?",
    required,
    "1.1315",
    "FDA requires a contact who can answer questions about the plan and records.",
    "Identify the contact in your plan and keep their details current.",
  ],
  [
    "Event records",
    "Do you keep the required details for each step you perform?",
    required,
    "1.1325",
    "FSMA 204 calls these steps Critical Tracking Events. The required details, or Key Data Elements, differ for steps like receiving and shipping.",
    "Match your activities to sections 1.1325 through 1.1350. Check each required field against a real record.",
  ],
  [
    "Record location",
    "Does your plan say where each record is stored?",
    required,
    "1.1315",
    "The plan must identify both the location and format of required records, even when they are kept in different systems.",
    "List each record, its format and its location in the plan. Include any records held by a partner.",
  ],
  [
    "Record protection",
    "Are your records readable and protected from loss?",
    required,
    "1.1455",
    "FDA allows original paper or electronic records and true copies. They must stay legible and be stored to prevent damage or loss.",
    "Check paper files and electronic copies for missing or unreadable information. Protect the originals or true copies.",
  ],
  [
    "Record retention",
    "Do you keep required records for at least two years?",
    required,
    "1.1455",
    "The general retention period starts when you create or receive the record. Keep the previous plan for two years after updating it.",
    "Check retention settings and archive previous plans. Review any special rules that apply to your records.",
  ],
  [
    "FDA requests",
    "Can you give FDA the requested records within 24 hours?",
    required,
    "1.1455",
    "FDA can agree to another reasonable timeframe. Include the information needed to understand your records.",
    "Identify who will collect and explain the records. Test retrieval against the FDA timeframe.",
  ],
  [
    "Sortable spreadsheet",
    "Can you provide a sortable spreadsheet if FDA requires one?",
    "Required in some cases",
    "1.1455",
    "This applies to certain public health requests. Some businesses are exempt from the spreadsheet format.",
    "Check whether the spreadsheet rule applies. If it does, test an export and confirm dates and codes sort correctly.",
  ],
  [
    "Practice trace",
    "Have you practiced tracing one lot from start to finish?",
    practice,
    "",
    "A practice run can reveal missing links before a real request. FSMA 204 does not require this drill.",
    "Choose one lot. Follow it through your records and time how long it takes to assemble the information.",
  ],
  [
    "Backup staff",
    "Can another team member find the records if the main contact is away?",
    practice,
    "",
    "A backup can help you meet the response deadline. The rule does not require a second contact.",
    "Have a backup operator locate a sample record using their own authorized access.",
  ],
] as const;
export const choices = ["Yes", "No"] as const;
export type Answer = (typeof choices)[number];
export function evaluate(answers: readonly Answer[]) {
  if (
    answers.length !== checks.length ||
    checks.some((_, i) => !choices.includes(answers[i]))
  )
    throw Error("Answer every question first.");
  const items = checks.map(
    ([name, question, kind, section, why, action], i) => ({
      name,
      question,
      kind,
      section,
      why,
      action,
      answer: answers[i],
      stage: stages[Math.floor(i / 4)],
    }),
  );
  const gaps = items.filter((x) => x.answer === "No");
  const yes = items.length - gaps.length;
  return {
    score: Math.round((100 * yes) / items.length),
    yes,
    gaps,
    items,
    scopeConfirmed: answers[0] === "Yes" && answers[1] === "Yes",
  };
}
export type Result = ReturnType<typeof evaluate>;
export const caution =
  "This checklist cannot determine legal coverage or compliance. Confirm which requirements apply with your regulatory advisor.";
export const scoring =
  "The score is the percentage of Yes answers across all 12 questions, including recommendations. A No means review this item, not that you violated a rule.";
export const followUp =
  "Review your answers when your products, suppliers or processes change.";
