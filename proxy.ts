import { NextResponse, NextRequest } from "next/server";
import { live } from "./lib/site";
export function proxy(req: NextRequest) {
  const nonce = crypto.randomUUID().replaceAll("-", "");
  const policy =
    "default-src 'self'; script-src 'self' 'nonce-" +
    nonce +
    "'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; object-src 'none'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'";
  const h = new Headers(req.headers);
  h.set("x-nonce", nonce);
  h.set("Content-Security-Policy", policy);
  const res = NextResponse.next({ request: { headers: h } });
  for (const [k, v] of Object.entries({
    "Content-Security-Policy": policy,
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "DENY",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
  }))
    res.headers.set(k, v);
  if (!live()) res.headers.set("X-Robots-Tag", "noindex, nofollow");
  return res;
}
export const config = { matcher: ["/((?!_next/static|_next/image).*)"] };
