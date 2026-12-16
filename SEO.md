# Search release checklist

Set SITE_URL to the exact HTTPS origin without a path. INDEX_SITE defaults to false. Verify response headers, robots.txt and HTML on every staging host. Protect sensitive previews separately. Robots directives are not access control.

After approval set INDEX_SITE=true for production only. Reload containers, verify canonicals and redirects, check /sitemap.xml and /robots.txt and supply GOOGLE_SITE_VERIFICATION for an HTML tag if needed. Submit the sitemap in Search Console. Inspect Organization, Service and BreadcrumbList JSON-LD with a schema validator. The tests verify JSON parsing and type presence only.

Edit page names and descriptions in lib/content.ts and social defaults in lib/site.ts. Preserve unique intent and use Kent as the only business location. For migration, inventory existing indexed healthcare URLs and retain only relevant redirects with owner approval. Do not send unrelated historical pages to the homepage. Unknown routes return 404. Verify alternate host DNS and HTTPS before introducing a www redirect.
