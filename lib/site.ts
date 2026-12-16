import { pages } from "./content";
export const base = () =>
  new URL(process.env.SITE_URL || "http://localhost:3000");
export const live = () =>
  process.env.INDEX_SITE === "true" && base().protocol === "https:";
export function meta(key: string) {
  const [name, description] = pages[key],
    title = name + " | Hawva",
    url = new URL("/" + key, base()).href;
  return {
    title,
    description,
    metadataBase: base(),
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: "Hawva",
      images: ["/dock.webp"],
    },
    twitter: {
      card: "summary_large_image" as const,
      title,
      description,
      images: ["/dock.webp"],
    },
    robots: { index: live(), follow: live() },
    verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
  };
}
