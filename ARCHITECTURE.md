# Architecture

Caddy terminates HTTPS, compresses responses, limits request size and overwrites X-Real-IP. It forwards through the default private Compose network to one Next.js App Router process. Only Caddy publishes ports. The standalone Node 24 image runs under the node user with a read-only root filesystem.

The request proxy generates a fresh script nonce. Dynamic server rendering keeps the nonce and metadata in sync with runtime settings. Full document navigation intentionally renews this policy. The consultation form, checker, cost calculator and EDI demonstration use client components. HTML details controls, links and checkboxes handle the rest.

The page registry in lib/content.ts drives routing, metadata, menus and sitemap. Service and industry templates live in app/[...slug]. Unknown routes call notFound. The home and contact pages have separate components. app/parts.tsx holds shared calls to action, diagrams, FAQ and breadcrumbs.

POST /api/consult validates a URL-encoded request and waits for SMTP acceptance. There is no leads database or retry queue. A lost response after SMTP acceptance could cause a duplicate on retry. GET /health checks HTTP availability only. Scaling beyond one replica requires a shared abuse limiter.
