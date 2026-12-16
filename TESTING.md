# Verification

Use Node 24, npm ci and npm run build. Run npm run lint, npm run check, npm test and npm audit. Install browsers in a disposable runner with `npx playwright install --with-deps chromium firefox webkit`, then run `npm run e2e`. Use a clean workspace. The test harness copies assets into standalone output and starts Node on loopback 18773 and a local SMTP sink on 18772. Test mail is synthetic. Use only these local endpoints for abuse tests.

Playwright checks paths from the registry, internal link destinations, canonicals, titles, descriptions, JSON-LD shape, sitemap, unknown routes, keyboard navigation, mail acceptance and error handling. Chromium checks 320, 375, 390, 768, 1024, 1440 and 1920px. Firefox and WebKit check 375 and 1440. Chromium saves 36 screenshots under evidence and runs axe at 390 and 1440. Review them visually before release. CI archives PNGs for seven days.

For isolated container tests on a host without conflicting test ports or exported deployment variables use the following commands. Never mix the test project with production volumes.

```sh
docker compose --env-file tests/local.env -p hawvaqa up --wait --build
curl -fsS http://127.0.0.1:18770/health
docker compose --env-file tests/local.env -p hawvaqa ps
trivy image --scanners vuln --severity HIGH,CRITICAL hawvaqa-web:latest
trivy image --scanners vuln --severity HIGH,CRITICAL hawvaqa-caddy:latest
docker compose --env-file tests/local.env -p hawvaqa down -v
```

For Lighthouse run a separate web container on loopback with production metadata and no mail configuration. Use a runner with Chrome installed.

```sh
docker run --rm -d --name hawva-audit -p 127.0.0.1:18775:3000 -e SITE_URL=https://hawva.io -e INDEX_SITE=true hawvaqa-web
npx lighthouse http://127.0.0.1:18775/ --chrome-flags=--headless
npx lighthouse http://127.0.0.1:18775/ --chrome-flags=--headless --preset=desktop
docker stop hawva-audit
```

December 16, 2026 lab observations on Linux AMD64 with headless Chromium and Lighthouse 13.8.0, single runs on local standalone HTTP with production metadata. Mobile performance 97, LCP 2.3 s, CLS 0.012, TBT 130 ms. Desktop performance 99, LCP 1.0 s, CLS 0.002, TBT 20 ms. Accessibility, best practices and SEO each scored 100 on both. The initial staging run before responsive crops scored 64 performance and 69 SEO with noindex enabled. Results vary with CPU load. TBT does not measure real-user INP. No public latency or field data was collected.

Nine unit tests and twelve browser tests passed locally. No axe rule violations were reported in the tested views. SMTP was accepted at the test sink. Missing SMTP returned HTTP 503. See ACCESSIBILITY.md for manual checks. Review real DNS, TLS renewal, inbox delivery, backups and recovery separately in an authorized deployment.
