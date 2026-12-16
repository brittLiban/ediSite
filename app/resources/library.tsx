import { toolsList, guides, sample } from "../../lib/resources";
import { pages } from "../../lib/content";
import { rule } from "../../lib/regulation";
import { Calculator, Demo } from "./interactive";
export function Library({ id }: { id: string }) {
  const guide = guides.find((g) => "resources/" + g[0] === id);
  return (
    <section className="wrap library">
      {id === "resources" && (
        <>
          <h2>Interactive tools & reports</h2>
          {toolsList.map(([k, n, d], i) => (
            <a key={k} className="service" href={"/" + k}>
              <b>0{i + 1}</b>
              <strong>{n}</strong>
              <div>{d}</div>
              <span>↗</span>
            </a>
          ))}
          <h2>Field guides</h2>
          {guides.map(([k, n, d], i) => (
            <a key={k} className="service" href={"/resources/" + k}>
              <b>0{i + 1}</b>
              <strong>{n}</strong>
              <div>{d}</div>
              <span>↗</span>
            </a>
          ))}
        </>
      )}
      {id === "resources/edi-demo" && <Demo />}
      {id === "resources/savings-calculator" && <Calculator />}
      {id === "resources/sample-assessment" && (
        <>
          <small>Simulated data / Fictional facility</small>
          <h2>Produce distributor assessment</h2>
          <p>
            This sample covers a leafy greens receipt, a short shipment and a
            mock trace. All findings are fictional. It is not a compliance
            determination.
          </p>
          <a href="/sample-assessment.pdf" download className="btn">
            Download sample PDF ↓
          </a>
          {sample.map(([priority, title, finding, correction, accept]) => (
            <div key={title} className="workbench">
              <div>
                <small>{priority}</small>
                <h3>{title}</h3>
              </div>
              <div>
                <p>{finding}</p>
                <p>
                  <strong>Recommended correction. </strong>
                  {correction}
                </p>
                <p>
                  <strong>Acceptance test. </strong>
                  {accept}
                </p>
              </div>
            </div>
          ))}
        </>
      )}
      {guide && (
        <article>
          {guide[4].map(([heading, body], i) => (
            <div className="workbench" key={heading}>
              <div>
                <small>Step 0{i + 1}</small>
                <h2>{heading}</h2>
              </div>
              <p>{body}</p>
            </div>
          ))}
          {guide[0] === "food-traceability" && (
            <p>
              <a href={rule.source}>FDA rule and exemptions</a> ·{" "}
              <a href={rule.list}>Food Traceability List</a>
            </p>
          )}
          {["retailer-requirements", "edi-troubleshooting"].includes(
            guide[0],
          ) && (
            <p>
              <a href="https://documents.gs1us.org/adobe/assets/deliver/urn%3Aaaid%3Aaem%3A49743515-bce6-4446-8273-6369fc8010f8/Food-Industry-Guidance-for-Streamlining-Your-Logistics-Labels.pdf">
                GS1 US logistics label guidance (PDF)
              </a>
            </p>
          )}
          <a className="btn" href={"/" + guide[3]}>
            {pages[guide[3]][0]} ↗
          </a>
        </article>
      )}
      {id !== "resources" && (
        <p>
          <a href="/resources" className="textlink">
            All tools and guides ↗
          </a>
        </p>
      )}
    </section>
  );
}
