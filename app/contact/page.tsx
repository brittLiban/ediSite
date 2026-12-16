import { meta } from "../../lib/site";
import { Intro } from "../parts";
import Form from "./form";
export const generateMetadata = () => meta("contact");
export default async function Contact({
  searchParams,
}: {
  searchParams: Promise<{ area?: string }>;
}) {
  return (
    <>
      <Intro id="contact" />
      <section className="wrap split">
        <div>
          <h2>What would you like to solve?</h2>
          <p>
            Choose an FSMA 204 readiness assessment or a general EDI and
            integration consultation. We’ll arrange a time to discuss your
            priorities and suggest a next step.
          </p>
          <p>
            Keep it general. Never send credentials, EDI records, personal
            records or confidential supplier data.
          </p>
        </div>
        <Form food={(await searchParams).area === "food"} />
      </section>
    </>
  );
}
