import { Library } from "../resources/library";
import { notFound } from "next/navigation";
import { services, sectors, pages } from "../../lib/content";
import { meta } from "../../lib/site";
import { Intro, CTA, FAQ, Industries } from "../parts";
import Food from "../food";
type Props = { params: Promise<{ slug: string[] }> };
async function key({ params }: Props) {
  const id = (await params).slug.join("/");
  if (!Object.hasOwn(pages, id)) notFound();
  return id;
}
export async function generateMetadata(p: Props) {
  return meta(await key(p));
}
export default async function Detail(p: Props) {
  const id = await key(p),
    s = services.find((x) => x[0] === id),
    industry = sectors.find((x) => "industries/" + x[0] === id),
    food = id === "fsma-204";
  return (
    <>
      <Intro id={id} />
      {id.startsWith("resources") && <Library id={id} />}
      {id === "edi" && (
        <div className="wrap">
          <a className="textlink" href="/resources/edi-demo">
            Investigate a simulated ASN mismatch ↗
          </a>
        </div>
      )}
      {["automation", "chargebacks"].includes(id) && (
        <div className="wrap">
          <a className="textlink" href="/resources/savings-calculator">
            Estimate operational costs ↗
          </a>
        </div>
      )}
      {food && <Food />}
      {s && (
        <>
          <section className="wrap split">
            <div>
              <small>Our approach</small>
              <h2>{food ? "How Hawva helps" : "What goes wrong"}</h2>
              <p>{s[3]}</p>
            </div>
            <div>
              {[
                "What to prepare",
                "Implementation",
                "What you receive",
                "Ongoing support",
              ].map((x, i) => (
                <div key={x}>
                  <h3>{x}</h3>
                  <p>
                    {s[i + 4]}
                    {i % 2 === 0 ? "." : ""}
                  </p>
                </div>
              ))}
              {food && (
                <p>
                  Hawva provides technical readiness and implementation support.
                  We do not provide legal advice, certify compliance or
                  guarantee regulatory outcomes.
                </p>
              )}
            </div>
          </section>
          <FAQ
            rows={[
              [s[8], s[9]],
              food
                ? [
                    "Is an API mandatory?",
                    "The rule allows paper or electronic records. Your retrieval process still needs to meet applicable response and spreadsheet requirements.",
                  ]
                : [
                    "Can we start with a single partner?",
                    "Yes. We can scope one partner workflow and agree on acceptance criteria before expanding.",
                  ],
              [
                "How should we share records?",
                "Use the public form only for a general description. Agree on a secure exchange method and redact sensitive fields before any technical review.",
              ],
            ]}
          />
        </>
      )}
      {id === "industries" && <Industries />}
      {industry && (
        <section className="wrap split">
          <div>
            <small>Example workflow</small>
            <h2>{industry[4]}</h2>
          </div>
          <div>
            <p>{industry[3]}</p>
            <p>
              Start with a process owner and a redacted example. We can map the
              handoffs and document a test for this scenario.
            </p>
            <a className="textlink" href={"/" + industry[5]}>
              {pages[industry[5]][0]} ↗
            </a>
          </div>
        </section>
      )}
      {id === "about" && (
        <section className="wrap split">
          <h2>Connecting Systems. Simplifying Operations.</h2>
          <div>
            <h3>Based in Kent, Washington</h3>
            <p>
              Liban Britt leads Hawva. His professional experience at
              Weyerhaeuser and Costco includes software, EDI, enterprise
              integration and work with hundreds of vendors and suppliers. These
              employers are mentioned for background only. No client
              relationship, partnership or endorsement is implied.
            </p>
            <p>
              We serve U.S. businesses with a focus on the Pacific Northwest.
              Our local market includes Seattle, Renton, Tukwila and Auburn, the
              Sumner and Fife warehouse corridors and freight operations around
              Tacoma.
            </p>
            <h3>Ethical business commitments</h3>
            <p>
              Islamic business principles guide our choice of work. We exclude
              services that directly facilitate alcohol, recreational drugs
              including cannabis, pork or other prohibited foods, gambling,
              tobacco or vaping, adult entertainment, interest-based financial
              products and other prohibited activities.
            </p>
            <p>
              We review the specific products and processes involved at
              diversified businesses. We exclude prohibited work and separately
              review unclear engagements before accepting them. We make no claim
              of religious endorsement or halal certification.
            </p>
          </div>
        </section>
      )}
      {id === "privacy" ? (
        <section className="wrap split">
          <h2>How we use your information</h2>
          <div>
            <h3>Interactive tools</h3>
            <p>
              The checker and calculator process your answers in your browser.
              Downloading your personal report does not send answers to Hawva.
              We receive a brief summary only if you choose to include it and
              submit the consultation form.
            </p>
            <h3>Consultation requests</h3>
            <p>
              We use the contact, company and project details you submit to
              evaluate your request, reply and discuss next steps. Our hosting
              and email providers process the request for delivery. Messages
              stay in our business mailbox while needed for follow-up, business
              records or legal obligations. Provider backups may persist longer.
            </p>
            <h3>Site operation</h3>
            <p>
              The server processes network and browser information to deliver
              pages and prevent abuse. Short-lived request counters use the
              network address for up to 15 minutes. Infrastructure providers may
              retain technical logs under their own policies. This site uses no
              advertising trackers or marketing cookies.
            </p>
            <h3>Your choices</h3>
            <p>
              Request access, correction or deletion through the{" "}
              <a href="/contact">contact form</a>. Mention privacy in the
              description and provide only enough information to identify your
              request. We may verify your identity before acting.
            </p>
          </div>
        </section>
      ) : (
        <CTA food={food || industry?.[5] === "fsma-204"} />
      )}
    </>
  );
}
