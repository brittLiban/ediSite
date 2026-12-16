import { options } from "./content.ts";
export const fields = {
  name: "Full name",
  company: "Company name",
  email: "Business email",
  phone: "Phone number",
  industry: "Industry",
  area: "Area of interest",
  systems: "Existing systems",
  challenge: "Operational challenges",
  method: "Preferred contact method",
  availability: "Preferred days, times and time zone",
};
export type Field = keyof typeof fields;
export function validate(data: Record<string, string>) {
  const errors: Partial<Record<Field, string>> = {};
  for (const key of Object.keys(fields) as Field[]) {
    const v = data[key]?.trim() || "";
    if (!v && !["systems", "challenge", "phone", "availability"].includes(key))
      errors[key] = "Please enter a value.";
    if (
      v.length > (key === "challenge" ? 1200 : 160) ||
      /[\x00-\x09\x0b\x0c\x0e-\x1f\x7f]/.test(v) ||
      (key !== "challenge" && /[\r\n]/.test(data[key] || ""))
    )
      errors[key] = "Check the length or remove control characters.";
  }
  if (!/^[a-z0-9._%+-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i.test(data.email))
    errors.email = "Enter a valid email address.";
  if (!options.includes(data.area)) errors.area = "Choose a service.";
  if (!["Phone", "Email"].includes(data.method))
    errors.method = "Choose phone or email.";
  if (
    (data.phone || data.method === "Phone") &&
    (!/^[+() .0-9-]{7,30}$/.test(data.phone) ||
      data.phone.replace(/\D/g, "").length < 7)
  )
    errors.phone = "Enter a phone number or select email.";
  return errors;
}
