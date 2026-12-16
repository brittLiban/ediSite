import "@fontsource-variable/manrope/index.css";
import "@fontsource/ibm-plex-mono/latin-500.css";
import "./style.css";
import { services } from "../lib/content";
import { headers } from "next/headers";
import { base } from "../lib/site";
import Image from "next/image";
import Link from "next/link";
function Logo() {
  return (
    <Link className="logo" href="/">
      <Image src="/icon.svg" width={38} height={38} alt="" />
      Hawva
    </Link>
  );
}
export default async function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  const nonce = (await headers()).get("x-nonce") || undefined;
  const nav = (
    <>
      <a href="/fsma-204">FSMA 204</a>
      <a href="/#services">Services</a>
      <a href="/industries">Industries</a>
      <a href="/resources">Resources</a>
      <a href="/about">About</a>
    </>
  );
  return (
    <html lang="en">
      <body>
        <script
          nonce={nonce}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Hawva",
              url: base().origin,
              address: {
                "@type": "PostalAddress",
                addressLocality: "Kent",
                addressRegion: "WA",
                addressCountry: "US",
              },
              areaServed: "US",
            }),
          }}
        />
        <a href="#main" className="skip">
          Skip to content
        </a>
        <header>
          <div className="wrap bar">
            <Logo />
            <nav aria-label="Main">{nav}</nav>
            <a className="btn" href="/contact">
              Free Assessment <span>↗</span>
            </a>
            <details className="menu">
              <summary>Menu</summary>
              <nav aria-label="Mobile">
                {nav}
                <a href="/contact">Free assessment</a>
              </nav>
            </details>
          </div>
        </header>
        <main id="main">{children}</main>
        <footer>
          <div className="wrap grid">
            <div>
              <Logo />
              <p>Connecting Systems. Simplifying Operations.</p>
              <small>Kent, Washington · USA</small>
            </div>
            <div>
              {services.map(([k, n]) => (
                <a key={k} href={"/" + k}>
                  {n}
                </a>
              ))}
            </div>
            <div>
              {nav}
              <a href="/contact">Contact</a>
              <a href="/privacy">Privacy policy</a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
