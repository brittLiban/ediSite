import { Flow } from "./parts";
import { rule } from "../lib/regulation";
export default function Food() {
  return (
    <>
      <section className="wrap split">
        <div>
          <small>FDA Food Traceability Rule</small>
          <h2>Which records follow your food?</h2>
          <a className="btn" href="/fsma-204-assessment">
            Take the free self-assessment ↗
          </a>
        </div>
        <div>
          <p>
            Section 204 of the Food Safety Modernization Act led to additional
            recordkeeping requirements for certain foods. Businesses that
            manufacture, process, pack or hold items on the{" "}
            <a href={rule.list}>Food Traceability List</a> may be covered. Check
            the exact food and form, including listed ingredients that remain in
            that form.
          </p>
          <p>
            Fresh leafy greens and certain finfish are examples. Full and
            partial exemptions depend on the operation, food and circumstances.
            Review § 1.1305 with your advisor before defining scope.
          </p>
          <h3>Compliance and enforcement</h3>
          <p>{rule.timeline}</p>
          <a href={rule.source}>FDA final rule and exemption resources</a>
          <p>Reviewed {rule.review}</p>
        </div>
      </section>
      <section className="tint">
        <div className="wrap">
          <small>Traceability lifecycle</small>
          <h2>Follow one lot through the chain.</h2>
          <Flow food />
          <div className="grid">
            <div>
              <h3>Critical Tracking Events</h3>
              <p>
                Each covered step has distinct record requirements. The produce
                example shows six event types. Another event applies to first
                land-based receiving of food from a fishing vessel.
              </p>
            </div>
            <div>
              <h3>Key Data Elements</h3>
              <p>
                Match each event with its required fields. Depending on the
                event these can include location, date, product, quantity, unit
                and reference document. Identify which fields must travel to the
                next partner.
              </p>
            </div>
            <div>
              <h3>Traceability Lot Codes</h3>
              <p>
                When required, assign a code at initial packing, first
                land-based receiving or transformation. Keep the code linked to
                its source and relevant records. Preserve incoming codes through
                ordinary shipping and receiving.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="wrap split">
        <h2>Can your team retrieve the records?</h2>
        <div>
          <p>
            Covered operators need a traceability plan describing their
            procedures, including how they identify covered food, keep records
            and assign codes where applicable. Identify a contact and include
            farm maps where required.
          </p>
          <p>
            Required records must be available to FDA within 24 hours of a
            request or another reasonable period agreed with FDA. In specified
            public health situations FDA may require a sortable electronic
            spreadsheet within that window, subject to exemptions.
          </p>
          <h3>Recommended readiness checklist</h3>
          <p>
            Use these checks for a practice run. Selections stay on this page.
          </p>
          {[
            "Confirm food, activity and exemption decisions with an advisor.",
            "Map each event to its fields, source system and owner.",
            "Check supplier lot codes against receiving labels.",
            "Link input lots to outputs across splits and transformations.",
            "Export a sortable file and check missing values and units.",
            "Time a mock request and assign corrective actions.",
          ].map((x) => (
            <label className="tick" key={x}>
              <input type="checkbox" />
              {x}
            </label>
          ))}
        </div>
      </section>
      <section className="dark">
        <div className="wrap split">
          <h2>Bring suppliers into the test early.</h2>
          <div>
            <p>
              Late changes to labels, partner mappings and warehouse screens can
              mean paying for the same work twice. An early pilot gives
              suppliers time to correct problems before a full rollout.
            </p>
            <ol>
              <li>Send a field guide and agree on units and identifiers.</li>
              <li>Collect a sample through a template, EDI message or API.</li>
              <li>Reject missing fields with a clear correction request.</li>
              <li>
                Match the first delivery to its physical label and monitor
                exceptions.
              </li>
            </ol>
            <p>
              An EDI shipment notice can carry agreed lot details. An API can
              check them against receiving records. Confirm what both systems
              support before choosing a format.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
