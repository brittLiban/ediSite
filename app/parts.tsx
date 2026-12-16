import Schematic from "./schema";
import { headers } from "next/headers";
import { pages, sectors, services } from "../lib/content";
import { base } from "../lib/site";
export async function Intro({ id }: { id: string }) {
  const levels = ["", ...(id.includes("/") ? [id.split("/")[0]] : []), id];
  const items = levels.map((p, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: p ? pages[p][0] : "Home",
    item: base().origin + "/" + p,
  }));
  const data: object[] = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: items,
    },
  ];
  if (services.some(([k]) => k === id))
    data.push({
      "@context": "https://schema.org",
      "@type": "Service",
      name: pages[id][0],
      description: pages[id][1],
      provider: { "@type": "Organization", name: "Hawva", url: base().origin },
      areaServed: "US",
    });
  return (
    <section className="intro">
      <div className="wrap">
        <Schematic index={Object.keys(pages).indexOf(id)} />
        <script
          nonce={(await headers()).get("x-nonce") || undefined}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
        />
        <nav aria-label="Breadcrumb">
          {items.map((x, i) =>
            i === items.length - 1 ? (
              <span key={i}>{x.name}</span>
            ) : (
              <a key={i} href={x.item}>
                {x.name} /{" "}
              </a>
            ),
          )}
        </nav>
        <h1>{pages[id][0]}</h1>
        <p>{pages[id][1]}</p>
      </div>
    </section>
  );
}
export function CTA({ food = false }) {
  return (
    <section className="dark">
      <div className="wrap split">
        <h2>Start with a free 15-minute consultation.</h2>
        <div>
          <p>
            Bring one operational challenge. Leave with preliminary
            recommendations and a practical next step.
          </p>
          <a className="btn" href={"/contact" + (food ? "?area=food" : "")}>
            {food ? "Request a readiness assessment" : "Get a Free Assessment"}{" "}
            <span>↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
export function FAQ({ rows }: { rows: string[][] }) {
  return (
    <section className="wrap split">
      <h2>Common questions</h2>
      <div>
        {rows.map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
export function Industries() {
  return (
    <section className="wrap split">
      <div>
        <small>Industry focus</small>
        <h2>From the grower to the retail shelf.</h2>
      </div>
      <div>
        {sectors.map(([k, n]) => (
          <a className="row" key={k} href={"/industries/" + k}>
            {n}
            <span>↗</span>
          </a>
        ))}
      </div>
    </section>
  );
}
export function Flow({ food = false }) {
  const steps = food
    ? ["Harvest", "Cool", "Pack", "Ship", "Receive", "Transform"]
    : ["Supplier", "EDI provider", "Hawva", "ERP", "Warehouse", "Retailer"];
  return (
    <figure>
      <figcaption>
        {food
          ? "Example produce lot · selected events"
          : "Example order flow · coordinated by Hawva"}
      </figcaption>
      <ol>
        {steps.map((s, i) => (
          <li key={s}>
            <svg
              aria-hidden="true"
              width="48"
              height="48"
              viewBox="0 0 48 48"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
            >
              <path
                d={
                  [
                    "M24 43V23Q5 24 6 6Q24 6 24 23Q24 9 42 9Q42 26 24 26",
                    "M7 15H41L34 8M41 32H7L14 39M7 22H41",
                    "M5 14L24 4L43 14V34L24 44L5 34ZM5 14L24 24L43 14M24 24V44M14 9L33 19V28",
                    "M5 9H43V38H5ZM5 17H43M11 24H36M11 31H24",
                    "M4 42V16L24 5L44 16V42ZM12 42V21H36V42M12 28H36M12 35H36",
                    "M6 17L10 6H38L42 17ZM9 17V42H39V17M15 42V26H25V42M30 26H35V32H30Z",
                  ][i]
                }
              />
            </svg>
            {s}
          </li>
        ))}
      </ol>
    </figure>
  );
}
