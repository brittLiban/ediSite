# Editorial guide

The service tuples in lib/content.ts contain slug, title, summary, consequence, inputs, process, deliverables, support and a question with answer. Industry entries contain a slug, name, summary, hypothetical example, discussion question and service link. Keep claims limited to services Hawva can scope. Check engagement suitability with the owner before accepting work.

Change dates and FDA URLs in lib/regulation.ts. Immediately before publication, recheck the [final rule](https://www.fda.gov/food/food-safety-modernization-act-fsma/fsma-final-rule-requirements-additional-traceability-records-certain-foods), [food list](https://www.fda.gov/food/food-safety-modernization-act-fsma/food-traceability-list), exemptions and any subsequent rulemaking. Record the review date only after checking. Update app/food.tsx and FAQs separately for substantive changes. Keep enforcement, proposed rule changes and internal recommendations distinct.

Owner review required before publication for privacy text, actual mailbox and provider retention, consultation terms, professional biography and ethical scope. Edit company details in app/layout.tsx and app/[...slug]/page.tsx. Change the delivery address through MAIL_TO. Never put secrets in public content.

Research informed the use of event mapping and handoff examples. [Trustwell](https://www.trustwell.com/resources/building-traceability-programs-that-work/) emphasizes supplier readiness. [SPS Commerce](https://www.spscommerce.com/products/fulfillment/integrated-fulfillment/system-integrations/extensiv/) and [Extensiv](https://help.extensiv.com/en_US/1624628-sps-commerce-implementation-overview) illustrate the relationship between EDI and warehouse systems. Hawva leads with one customer workflow, expected deliverables and a short consultation. These companies have no implied relationship with Hawva.

## Tools and resources

Edit guides, the sample findings and tool index in lib/resources.ts. Keep the demo quantities consistent with the simulated report. Check both the HTML and PDF after edits. lib/readiness.ts stores four checks per stage, scoring and next steps. Scope confirmation and practice scores are separate. Do not interpret scores as legal determinations. lib/report.ts builds the personal report locally. The sample PDF is generated at build time by app/sample-assessment.pdf/route.ts. Recheck layout and the guard for overflowing pages after copy changes.

lib/costs.ts holds scenario bounds and math. Avoid counting the same labor, error or deduction twice. The reduction and recurring implementation cost are entered by the visitor. No performance guarantee or user data storage is implied.
