import nodemailer from "nodemailer";
import { validate, fields, Field } from "../../../lib/lead";
import { base } from "../../../lib/site";
const limits = new Map<string, { count: number; until: number }>();
const clean = setInterval(() => {
  for (const [id, x] of limits) if (x.until <= Date.now()) limits.delete(id);
}, 30000);
clean.unref();
function fail(status: number, error: string) {
  return Response.json({ error }, { status });
}
export async function POST(req: Request) {
  if (req.headers.get("origin") !== base().origin)
    return fail(403, "Request origin does not match this site.");
  const id = req.headers.get("x-real-ip") || "local";
  const now = Date.now();
  let bucket = limits.get(id);
  if (!bucket || bucket.until <= now) {
    if (limits.size > 10000) return fail(429, "Try later.");
    bucket = { count: 0, until: now + 870000 };
    limits.set(id, bucket);
  }
  if (++bucket.count > 8)
    return fail(429, "Too many attempts. Please wait 15 minutes.");
  const size = Number(req.headers.get("content-length"));
  if (
    !size ||
    size > 16384 ||
    !req.headers
      .get("content-type")
      ?.startsWith("application/x-www-form-urlencoded")
  )
    return fail(413, "Please shorten the request.");
  const params = new URLSearchParams(await req.text());
  if (params.get("website")) return fail(400, "Submission blocked.");
  const data = Object.fromEntries(params);
  const errors = validate(data);
  if (Object.keys(errors).length)
    return Response.json({ errors }, { status: 422 });
  const {
    SMTP_HOST: host,
    SMTP_PORT,
    SMTP_USER: user,
    SMTP_PASS: pass,
    MAIL_FROM: from,
    MAIL_TO: to,
  } = process.env;
  const local = host === "127.0.0.1";
  if (!host || !from || !to || !SMTP_PORT || (!local && (!user || !pass)))
    return fail(503, "Email delivery is unavailable. Please try again later.");
  try {
    const mail = nodemailer.createTransport({
      host,
      port: Number(SMTP_PORT),
      secure: SMTP_PORT === "465",
      requireTLS: !local,
      auth: user ? { user, pass } : undefined,
      connectionTimeout: 8000,
      socketTimeout: 15000,
      greetingTimeout: 8000,
      disableFileAccess: true,
      disableUrlAccess: true,
    });
    const r = await mail.sendMail({
      from,
      to,
      replyTo: data.email,
      subject: "Hawva consultation request",
      text: (Object.keys(fields) as Field[])
        .map((k) => fields[k] + ": " + (data[k] || "").trim())
        .join("\n"),
    });
    if (!r.accepted.length || r.rejected.length) throw Error();
    return Response.json({ sent: true });
  } catch {
    console.error("Consultation SMTP delivery failed");
    return fail(502, "We could not confirm delivery. Please try again later.");
  }
}
