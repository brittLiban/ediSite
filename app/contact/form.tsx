"use client";
import { useState, useRef } from "react";
import { options } from "../../lib/content";
import { fields, Field } from "../../lib/lead";
export default function Form({
  food,
  summary,
}: {
  food: boolean;
  summary?: string;
}) {
  const [errors, set] = useState<Partial<Record<Field, string>>>({}),
    [message, say] = useState(""),
    [busy, wait] = useState(false),
    [sent, done] = useState(false);
  const [include, share] = useState(false);
  const status = useRef<HTMLParagraphElement>(null);
  return (
    <form
      method="post"
      action="/api/consult"
      onSubmit={async (e) => {
        e.preventDefault();
        if (busy) return;
        const f = e.currentTarget;
        wait(true);
        set({});
        say("Sending…");
        try {
          const data = new FormData(f);
          if (include && summary)
            data.set("challenge", [summary, data.get("challenge")].join("\n"));
          const r = await fetch("/api/consult", {
            method: "POST",
            body: new URLSearchParams(
              data as unknown as Record<string, string>,
            ),
          });
          const d = await r.json();
          if (r.ok && d.sent) {
            done(true);
            say(
              "Your request was accepted for delivery. We’ll follow up to arrange a time.",
            );
          } else {
            set(d.errors || {});
            say(d.error || "Please correct the marked fields.");
          }
        } catch {
          say(
            "Delivery could not be confirmed. Check your connection and try again.",
          );
        } finally {
          wait(false);
          requestAnimationFrame(() => status.current?.focus());
        }
      }}
    >
      <p ref={status} role="status" tabIndex={-1}>
        {message}
      </p>
      {!sent && (
        <>
          <input name="website" hidden tabIndex={-1} autoComplete="off" />
          {(Object.keys(fields) as Field[]).map((k) => {
            const optional = [
              "challenge",
              "systems",
              "phone",
              "availability",
            ].includes(k);
            const props = {
              name: k,
              required: !optional,
              "aria-invalid": !!errors[k],
              "aria-describedby": errors[k] ? k : undefined,
            };
            return (
              <label key={k}>
                {fields[k]} {optional ? "(optional)" : ""}
                {k === "area" || k === "method" ? (
                  <select
                    {...props}
                    defaultValue={
                      k === "method" ? "Email" : options[food ? 0 : 1]
                    }
                  >
                    {(k === "area" ? options : ["Email", "Phone"]).map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                ) : k === "challenge" ? (
                  <textarea {...props} maxLength={summary ? 800 : 1200} />
                ) : (
                  <input
                    {...props}
                    autoComplete={
                      (
                        {
                          name: "name",
                          company: "organization",
                          phone: "tel",
                          email: "email",
                        } as Record<string, string>
                      )[k]
                    }
                    type={
                      k === "email" ? "email" : k === "phone" ? "tel" : "text"
                    }
                    maxLength={160}
                  />
                )}
                {errors[k] && <strong id={k}>{errors[k]}</strong>}
              </label>
            );
          })}
          {summary && (
            <>
              <label className="tick">
                <input
                  type="checkbox"
                  checked={include}
                  onChange={(e) => share(e.target.checked)}
                />
                Include the following summary in my request
              </label>
              <p>{summary}</p>
            </>
          )}
          <p>
            We use this information to respond to your request.{" "}
            <a href="/privacy">Privacy policy</a>
          </p>
          <button disabled={busy} className="btn">
            Request consultation ↗
          </button>
        </>
      )}
    </form>
  );
}
