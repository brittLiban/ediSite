import { toolsList, guides } from "./resources.ts";
export const services = [
  [
    "fsma-204",
    "FSMA 204 readiness",
    "Follow a food lot from supplier to shipment. Find missing records before a time-sensitive request turns into days of manual research.",
    "A receiver scans a pallet, but the lot in the warehouse system disappears when the order ships. Reconstructing that link pulls people away from operations and can make it harder to narrow the affected inventory.",
    "A product list, process map, sample labels and field definitions",
    "Map events and lot codes across systems. Validate supplier records, test reporting and run a timed mock trace.",
    "An event and field matrix, supplier templates, a gap register and an export test report",
    "Monitor missing fields and retest after partner changes.",
    "Can we start with one product?",
    "Yes. Choose a representative food, facility and supplier. Use the findings to prioritize the next lane.",
  ],
  [
    "edi",
    "Managed EDI services",
    "Find out which electronic orders, shipment notices and invoices reached their destination and which need attention.",
    "A missing acknowledgment can leave an order sitting unnoticed until the shipping window closes. Blind retries can duplicate an invoice.",
    "Trading partner guides, document types, acknowledgment rules and sanitized error examples",
    "Trace the failure from transport through translation and posting. Configure connectivity, correct mappings and exercise accepted and rejected examples before retailer onboarding.",
    "A transaction map, partner test results, acknowledgment dashboard and exception runbook",
    "Monitor traffic, investigate failed documents and coordinate partner changes.",
    "Which X12 transactions can you help with?",
    "Depending on partner specifications, we can work with 850 purchase orders, 856 advance ship notices (ASNs), 810 invoices, 997 or 999 acknowledgments and warehouse messages such as 940 and 945.",
  ],
  [
    "vendor-management",
    "Vendor management",
    "Give suppliers one clear path from initial invitation to a validated first shipment.",
    "Missing item identifiers and inconsistent pack sizes create receiving delays. Teams spend hours chasing the same information in separate inboxes.",
    "An onboarding checklist, field definitions, approval roles and partner categories",
    "Define required fields by vendor type. Automate requests and reminders, check submissions against item records and route exceptions to named owners. Test the first trading partner exchange.",
    "A supplier intake workflow, validation rules, exception queue and performance report",
    "Track overdue responses, repeat errors and onboarding progress.",
    "Can suppliers use different formats?",
    "Yes. We can map spreadsheet, API and EDI submissions to a common record and flag conflicting values for review.",
  ],
  [
    "chargebacks",
    "Retailer chargeback prevention",
    "Trace deductions to the exact mismatch between a purchase order, shipment, advance ship notice and invoice.",
    "Recurring deductions erode margins. Without a timeline, teams can spend more time searching for evidence than correcting the underlying issue.",
    "Retailer rules, reason codes, cutoff times and redacted transaction timelines",
    "Reconcile ordered, packed, shipped and invoiced quantities. Compare ASN timing and carton identifiers with the retailer guide. Group recurring failures by cause.",
    "A root-cause register, dispute evidence index and pre-shipment controls",
    "Review new exceptions and tune alerts when retailer requirements change.",
    "Can you reverse a deduction?",
    "The retailer decides disputes. We help organize evidence and design checks to prevent the same issue recurring.",
  ],
  [
    "integration",
    "Enterprise integration",
    "Connect ERP, warehouse, EDI and legacy systems so teams can trust the same order across applications.",
    "When the warehouse confirms shipment but the ERP misses the update, inventory and billing drift apart. Manual correction introduces another chance for error.",
    "Interface specifications, system owners, identifiers, schedules and expected volumes",
    "Choose an API, webhook, SFTP file or EDI provider route. Map fields and units, define duplicate handling, simulate failures and reconcile totals during rollout.",
    "Interface contracts, transformations, tested connectors and recovery instructions",
    "Monitor delivery, investigate mismatches and manage version changes.",
    "Will we need to replace our ERP?",
    "We first evaluate supported exports and interfaces. If an endpoint is missing, we document the constraint and alternatives before implementation.",
  ],
  [
    "automation",
    "Business process automation",
    "Replace repetitive spreadsheet work with checks that show which records actually need human review.",
    "Copying data between reports can hide missing shipments and delay the financial close. A formula change can silently alter an entire month of totals.",
    "A walkthrough, redacted workbook layouts, reconciliation rules and approval thresholds",
    "Identify stable steps, automate data entry and reporting, reconcile inventory, shipments and invoice totals, then compare results with a manual cycle.",
    "A scheduled workflow, exception report, quality checks and operator instructions",
    "Monitor input quality and adjust rules as processes change.",
    "Can a person approve changes?",
    "Yes. Sensitive updates can pause in a review queue with the source values and reason for each exception.",
  ],
] as const;
export const sectors = [
  [
    "seafood",
    "Seafood",
    "Keep receiving references connected to packed cases as seafood moves from landing to cold storage.",
    "For a Washington seafood processor, compare vessel or supplier references with dock receipts. Check species, product form and lot source before matching packed cases to shipments.",
    "Can you trace a split lot across two freezer locations and identify every outbound case?",
    "fsma-204",
  ],
  [
    "produce",
    "Agriculture & produce",
    "Connect harvest and cooling records with the lot assigned at packing.",
    "Walk one leafy greens harvest from field bins to finished cartons. Reconcile grower field names with packhouse identifiers and check what happens when two crews use different date formats.",
    "Can the packing team find the correct field and cooling record from a carton label?",
    "fsma-204",
  ],
  [
    "food-manufacturing",
    "Food manufacturing",
    "Preserve ingredient genealogy when a production run combines several inputs.",
    "For a halal food line, link each ingredient issue to a batch and its finished lots. Account for rework separately so it remains visible when inventory is carried into the next run.",
    "Can you identify which finished shipments used one incoming ingredient lot?",
    "integration",
  ],
  [
    "cold-storage",
    "Cold storage",
    "Keep lot identity intact when pallets are moved, split or relabeled.",
    "Compare the customer lot reference on inbound paperwork with the freezer location record. Validate outbound picks against stock holds and reconcile case counts after partial withdrawals.",
    "Can staff distinguish a location transfer from a shipment to another facility?",
    "fsma-204",
  ],
  [
    "warehousing-3pl",
    "Warehousing & 3PL",
    "Give each customer a reliable view of orders moving through a shared warehouse.",
    "Map a client order to the warehouse release and match the shipping confirmation back to the original line. Test cancellations after picking and prevent a retried message from releasing a second order.",
    "How does the customer learn about a short pick before invoicing?",
    "edi",
  ],
  [
    "manufacturing-distribution",
    "Manufacturing & distribution",
    "Keep item codes, units and availability aligned across plants and distribution centers.",
    "Compare a plant’s case quantity with distributor selling units. Test a partial shipment and backorder through the ERP and warehouse system before switching a customer feed.",
    "Does the receiving location see units, cases or pallets when it allocates stock?",
    "automation",
  ],
  [
    "retail-suppliers",
    "Retail suppliers",
    "Spot retailer exceptions while the shipping team still has time to correct them.",
    "Compare carton labels with the ASN hierarchy and check the retailer cutoff against actual trailer departure. Retain the acknowledgment and shipment timeline for deduction reviews.",
    "Can the team demonstrate when a corrected ASN was accepted?",
    "chargebacks",
  ],
] as const;
export const pages: Record<string, string[]> = {
  "": [
    "Food traceability & enterprise integration",
    "Hawva helps businesses prepare for FSMA 204, manage EDI and vendor operations, connect existing systems and reduce costly supply chain errors.",
  ],
  "fsma-204-assessment": [
    "Free FSMA 204 readiness self-assessment",
    "Check 12 technical traceability practices and download a personalized action plan. No email required.",
  ],
  industries: [
    "Industries we serve",
    "Explore technical support for food producers, logistics teams, manufacturers and retail suppliers across the United States.",
  ],
  about: [
    "About Hawva",
    "Meet Liban Britt and learn how our Kent, Washington team approaches integration, responsible business and supply chain operations.",
  ],
  privacy: [
    "Privacy policy",
    "How Hawva handles consultation requests, technical logs and personal information.",
  ],
  contact: [
    "Get a free assessment",
    "Request a complimentary 15-minute technical consultation for FSMA 204 readiness, EDI or integration.",
  ],
};
for (const [key, name, desc] of services) pages[key] = [name, desc];
for (const [key, name, desc] of sectors)
  pages["industries/" + key] = [name + " services", desc];
pages.resources = [
  "Hawva resource center",
  "Free technical tools, a sample assessment and practical guides for food traceability, EDI, retailer requirements and supplier onboarding.",
];
for (const [k, n, d] of toolsList) pages[k] = [n, d];
for (const [k, n, d] of guides) pages["resources/" + k] = [n, d];
export const paths = Object.keys(pages);
export const options = [
  "FSMA 204 readiness",
  "General EDI and integration",
  "Vendor management",
  "Chargebacks",
  "Automation",
];
