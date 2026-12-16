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
        Choose one food, facility and workflow. Answer 12 questions to get a
        technical readiness score and a PDF action plan. No email required.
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
