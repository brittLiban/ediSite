# Hawva · ediSite

U.S. supply chain consulting site based in Kent, Washington. This repository is independent of the healthcare site. There is no public deployment workflow.

## Local development

Use Node 24 and npm. Run `npm ci`, then `npm run dev` and open http://127.0.0.1:3000. Set SITE_URL to match the browser origin for form testing. Production uses a per-request CSP. Use the production build for browser testing.

Run `npm run lint && npm run check && npm test && npm run build`. Follow [Testing](TESTING.md) for browser and SMTP tests. For production use [Deployment](DEPLOYMENT.md). Keep indexing off until review and authorization.

## Pages

- Home, /fsma-204, /edi, /vendor-management, /integration, /chargebacks, /automation
- /industries with /industries/seafood, /industries/produce, /industries/food-manufacturing, /industries/cold-storage, /industries/warehousing-3pl, /industries/manufacturing-distribution and /industries/retail-suppliers
- /about, /contact and /privacy

Read [Architecture](ARCHITECTURE.md), [Design system](DESIGN_SYSTEM.md), [Content guide](CONTENT_GUIDE.md), [Security](SECURITY.md), [Accessibility](ACCESSIBILITY.md) and [SEO](SEO.md) before release.

## Visual review

[Home desktop](docs/home-1440.webp) · [Home mobile](docs/home-390.webp) · [FSMA desktop](docs/fsma-204-1440.webp) · [FSMA mobile](docs/fsma-204-390.webp)

Full-page Chromium captures for all routes are archived by the Verify workflow. See [lab results](TESTING.md).

## Resources

The [resource center](https://hawva.io/resources) includes four guides and four tools. Use /fsma-204-assessment for the private 12-question checker, /resources/edi-demo for the simulated shipment investigation, /resources/savings-calculator for monthly costs and /resources/sample-assessment for the illustrative report. The simulated PDF is also available at /sample-assessment.pdf.

The self-assessment and calculator run locally in the browser. The checker loads pdf-lib on demand. Contact details and a preferred meeting window can be submitted separately. A short summary is included only by opt-in. The consultation is confirmed manually.
