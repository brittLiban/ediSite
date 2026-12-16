import { meta } from "../../lib/site";
import { rule } from "../../lib/regulation";
import Assessment from "./assessment";
import "./assessment.css";
export const generateMetadata = () => meta("fsma-204-assessment");
export default function Readiness() {
  return (
    <div className="assessment wrap">
      <nav aria-label="Breadcrumb">
        <a href="/">Home</a> / <a href="/fsma-204">FSMA 204</a> /
        Self-assessment
      </nav>
      <h1>Free FSMA 204 readiness checker</h1>
      <p>
        FSMA 204 is the FDA’s food traceability rule. It requires certain
        businesses to keep extra records so food can be traced during an
        outbreak.
      </p>
      <p>
        Pick one food at one facility. Answer 12 Yes or No questions to get a
        free PDF action plan. If your food is outside the rule or fully exempt,
        you can stop after checking coverage.
      </p>
      <noscript>
        Enable JavaScript for scoring or use the{" "}
        <a href="/fsma-204">readiness checklist</a>.
      </noscript>
      <Assessment />
      <div className="sources">
        Check applicability with your advisor. See the{" "}
        <a href={rule.list}>FDA Food Traceability List</a> and{" "}
        <a href={rule.source}>FDA rule and exemptions</a>.
      </div>
    </div>
  );
}
