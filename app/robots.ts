import { base, live } from "../lib/site";
export const dynamic = "force-dynamic";
export default function robots() {
  return {
    rules: { userAgent: "*", disallow: live() ? "/api/" : "/" },
    sitemap: base().origin + "/sitemap.xml",
  };
}
