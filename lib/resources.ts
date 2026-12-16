export const toolsList = [
  [
    "fsma-204-assessment",
    "Free FSMA 204 readiness checker",
    "Review one food workflow across 12 technical checks. Download a private, personalized PDF action plan.",
  ],
  [
    "resources/edi-demo",
    "Interactive EDI error demo",
    "Investigate a simulated mismatch between a warehouse shipment and an advance ship notice, then test the correction.",
  ],
  [
    "resources/sample-assessment",
    "Sample customer assessment",
    "Download a simulated assessment for a produce distributor. See the evidence, missing records and proposed fixes in priority order.",
  ],
  [
    "resources/savings-calculator",
    "Operational savings calculator",
    "Estimate the cost of manual reconciliation, EDI exceptions and retailer deductions. Compare your current costs with a scenario you choose.",
  ],
] as const;
export const guides = [
  [
    "food-traceability",
    "How to run a mock food trace",
    "Practice following a single lot across receiving and shipping before a real request arrives.",
    "fsma-204-assessment",
    [
      [
        "Define the exercise",
        "Choose a single product, lot, facility and date range. Confirm the applicable food, form, events and exemptions with your regulatory advisor. Decide who will act as the requester, who will gather evidence and who will review it. Start a timer when the request reaches the team.",
      ],
      [
        "Work backward and forward",
        "Begin with one outbound shipment line. Locate the pick record, lot code and inbound source. Then work forward from that receipt to every related shipment, remaining stock and documented loss. If a lot was transformed, record the links between inputs and outputs. Preserve the original codes.",
      ],
      [
        "Check the quantities",
        "In a simulated example, 40 cases arrive, 25 ship and 12 remain. Three cases need an explanation. Look for an adjustment, damage record or recorded unit conversion. Keep the discrepancy open until evidence accounts for it. Never fill gaps with guesses.",
      ],
      [
        "Test the handoff",
        "Ask a colleague outside the exercise to sort your export by date and filter by lot. Confirm identifiers keep leading zeros. Record elapsed time, missing fields and who can fix each gap. Repeat with a backup operator. These are practice recommendations. The FDA rule and exemptions determine legal duties.",
      ],
    ],
  ],
  [
    "retailer-requirements",
    "Turn a retailer guide into shipment checks",
    "Translate partner requirements into checks your shipping team can perform before a truck leaves.",
    "resources/sample-assessment",
    [
      [
        "Start with a dated source",
        "Obtain the current routing guide, message specification and any written exceptions for the destination and fulfillment program. Record the version, effective date and retailer contact. If two documents conflict, request written clarification.",
      ],
      [
        "Build a one-line test for each rule",
        "Give each row a source section, expected value, system field, comparison, deadline and owner. For example, when a partner requires a carton identifier on the ASN, scan a sample label and look for the exact identifier in the outbound file. Retain leading zeros.",
      ],
      [
        "Test timing separately",
        "Use one time zone for comparison. Record pack completion, trailer departure, notice creation, transmission and partner responses. Compare the correct timestamp with the partner’s stated cutoff. Investigate queue delays separately from late packing.",
      ],
      [
        "Prepare for an exception",
        "Keep a redacted evidence bundle with the order line, packing confirmation, message control number, acknowledgment and relevant rule. Assign someone to review disputes before the retailer’s deadline. Only the retailer can decide whether to reverse a deduction.",
      ],
    ],
  ],
  [
    "edi-troubleshooting",
    "Troubleshoot a rejected shipment notice",
    "Locate a document failure without creating a duplicate shipment or retransmitting the wrong data.",
    "resources/edi-demo",
    [
      [
        "Identify the exact message",
        "Capture the partner, purchase order, shipment ID, transmission time, interchange control number and document version in an authorized workspace. Check whether a cancellation or revised order arrived after picking began.",
      ],
      [
        "Separate transport from acceptance",
        "Confirm delivery to the intended endpoint. Locate any technical acknowledgment, then check for application-level rejection or a portal exception. A transport receipt by itself cannot establish that the receiver posted the correct quantities.",
      ],
      [
        "Compare three records",
        "Put the final warehouse confirmation beside the source export and translated ASN. Compare unit of measure, item code, carton hierarchy and shipped quantity. If the source already has the wrong value, investigate the extraction step before changing a map.",
      ],
      [
        "Correct and verify",
        "Reproduce with sanitized data. Include a short shipment, a complete order and a retry. Confirm partner replacement rules before resending. Verify that one shipment was posted, retain the response and add a regression check for the original failure.",
      ],
    ],
  ],
  [
    "supplier-onboarding",
    "Onboard a supplier with one test shipment",
    "Use a representative shipment to agree on identifiers, units and corrections before opening live traffic.",
    "vendor-management",
    [
      [
        "Agree on ownership",
        "Name contacts for item setup, receiving, integration and exceptions on both sides. Choose a permitted product and one destination. Agree on a secure exchange method and who can authorize a go-live.",
      ],
      [
        "Write a field agreement",
        "For each field, specify the source, format, length, example, owner and missing-value behavior. Start with partner item code, internal item code, quantity, unit and location. Add lot and source details where applicable. Record whether a case contains a fixed or variable quantity.",
      ],
      [
        "Exchange two examples",
        "First send a valid synthetic shipment and compare the receiver’s output with the source. Then omit one agreed field. The receiver should identify the exact missing value, notify the right person and avoid a duplicate when the correction arrives.",
      ],
      [
        "Review the first live delivery",
        "Have receiving match physical labels, quantities and system records before closing the shipment. Review unresolved exceptions with the supplier and agree on a follow-up date. Retain the signed field agreement and test evidence in your controlled system.",
      ],
    ],
  ],
] as const;
export const sample = [
  [
    "01 / First priority",
    "Missing lot source",
    "A receipt for simulated lot LG-017 contains the lot code but no link to the source location. The export cannot identify the packing site.",
    "Receiving lead: request the source reference through an approved channel. Preserve the original and retain the supplier correction.",
    "A second operator can locate the source from the receipt and exported lot record.",
  ],
  [
    "02 / Before the next shipment",
    "ASN quantity mismatch",
    "Shipment S-104 contains 96 cases. The outgoing ASN lists 100. The mapping used the ordered quantity. A final quantity comparison is missing.",
    "Integration lead: map confirmed cases and require a match to the final warehouse record. Follow the partner correction procedure.",
    "A 96-case short shipment produces 96 on the test ASN. A missing confirmation stops release.",
  ],
  [
    "03 / Next review cycle",
    "Incomplete exercise log",
    "The team assembled an export, but the start time, review time and backup operator sign-off were missing. Response time cannot be verified.",
    "Operations lead: create a timed exercise log and repeat the trace with an alternate operator.",
    "The log records elapsed time, evidence locations, remaining issues and a retest date.",
  ],
] as const;
