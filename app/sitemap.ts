import { base } from "../lib/site";
import { paths } from "../lib/content";
export const dynamic = "force-dynamic";
export default function sitemap() {
  return paths.map((p) => ({ url: base().origin + "/" + p }));
}
