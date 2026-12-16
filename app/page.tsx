/* eslint-disable @next/next/no-img-element -- Local pre-encoded responsive picture sources. */
import { meta } from "../lib/site";
import { services, pages } from "../lib/content";
import { FAQ, CTA, Industries, Flow } from "./parts";
export const generateMetadata = () => meta("");
export default function Home() {
  return (
    <>
      <div className="hero">
        <picture>
          <source media="(max-width: 700px)" srcSet="/port-sm.webp" />
          <img src="/port.webp" alt="" fetchPriority="high" />
        </picture>
        <div className="wrap">
          <small>Food traceability & enterprise integration</small>
          <h1>
            Simplifying compliance.
            <br />
            <em>
              Connecting your
              <br /> supply chain.
            </em>
          </h1>
          <p>{pages[""][1]}</p>
          <div className="actions">
            <a className="btn" href="/contact">
              Get a Free Assessment <span>↗</span>
            </a>
            <a href="#services">
              Explore Our Services <span>↓</span>
            </a>
          </div>
        </div>
      </div>
      <section className="wrap split feature">
        <div>
          <small>Flagship service &nbsp; / &nbsp; FSMA 204</small>
          <h2>Can you trace a lot from field to shipment?</h2>
          <p>
            {services[0][2]} Start by matching one supplier record against what
            your receiving and shipping teams actually see.
          </p>
          <a className="textlink" href="/fsma-204">
            Explore FSMA 204 readiness ↗
          </a>
        </div>
        <picture>
          <source media="(max-width: 700px)" srcSet="/farm-sm.webp" />
          <img
            width="1200"
            height="800"
            src="/farm.webp"
            alt="Rows of leafy greens in a commercial greenhouse"
            loading="lazy"
          />
        </picture>
      </section>
      <section className="tint" id="services">
        <div className="wrap">
          <small>Services</small>
          <h2>Where does the handoff break?</h2>
          <p>
            An order goes missing. A supplier sends the wrong pack size. A
            retailer deducts money from an invoice. We follow the record through
            each system to find the cause.
          </p>
          {services.map(([k, n, d], i) => (
            <a key={k} href={"/" + k} className="service">
              <b>0{i + 1}</b>
              <strong>{n}</strong>
              <div>{d}</div>
              <span>↗</span>
            </a>
          ))}
          <Flow />
        </div>
      </section>
      <Industries />
      <section className="dark">
        <div className="wrap">
          <small>How Hawva works</small>
          <h2>One workflow at a time.</h2>
          <div className="grid">
            {["Map the handoffs", "Test the fix", "Keep watch"].map((h, i) => (
              <div key={h}>
                <h3>
                  0{i + 1} / {h}
                </h3>
                <p>
                  {
                    [
                      "Walk through a real process with the people who run it. Identify where information is lost or entered twice.",
                      "Test a proposed change with sample records, including missing fields and rejected transactions. Compare the output before rollout.",
                      "Give each exception an owner and a recovery procedure. Retain Hawva for monitoring or manage it with your own team.",
                    ][i]
                  }
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="wrap split feature">
        <picture>
          <source media="(max-width: 700px)" srcSet="/dock-sm.webp" />
          <img
            width="1200"
            height="800"
            src="/dock.webp"
            alt="Container ship being unloaded at a terminal"
            loading="lazy"
          />
        </picture>
        <div>
          <small>Why Hawva</small>
          <h2>Built around the systems you use.</h2>
          <p>
            Based in Kent, Washington, Hawva brings hands-on vendor operations
            and software experience to the same conversation. We document the
            fix so your team can own it, whether you need a single project or an
            ongoing technical partner.
          </p>
          <a className="textlink" href="/about">
            Meet Hawva ↗
          </a>
        </div>
      </section>
      <FAQ
        rows={[
          [
            "Where should we start with FSMA 204?",
            "Check the FDA Food Traceability List and applicable exemptions with your regulatory advisor. Then pick one product and map its records from receiving through shipping.",
          ],
          [
            "Can you work with our current EDI provider?",
            "We review your provider’s supported interfaces and trading partner requirements before proposing any changes.",
          ],
          [
            "What does the free assessment include?",
            "A 15-minute discussion of one issue, preliminary recommendations and proposed next steps. Detailed testing is scoped separately.",
          ],
        ]}
      />
      <CTA />
    </>
  );
}
