import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { sample } from "../../lib/resources";
export const dynamic = "force-static";
export async function GET() {
  const pdf = await PDFDocument.create();
  pdf.setTitle("Hawva | Simulated customer assessment");
  const font = await pdf.embedFont(StandardFonts.Helvetica),
    bold = await pdf.embedFont(StandardFonts.HelveticaBold);
  const page = pdf.addPage([612, 792]);
  const ink = rgb(0.07, 0.18, 0.17),
    green = rgb(0, 0.31, 0.275);
  let y = 746;
  function write(text: string, size = 10, heavy = false) {
    const f = heavy ? bold : font;
    let line = "";
    function emit() {
      page.drawText(line, {
        x: 42,
        y,
        font: f,
        size,
        color: heavy ? green : ink,
      });
      line = "";
      y -= size + 4;
    }
    for (const word of text.split(" ")) {
      if (f.widthOfTextAtSize(line + " " + word, size) > 526) emit();
      line += (line ? " " : "") + word;
    }
    emit();
  }
  write("HAWVA     /     SIMULATED DATA     /     SAMPLE REPORT", 12, true);
  y -= 14;
  write("Produce distributor assessment", 24, true);
  write(
    "Fictional facility and findings. This example is not a customer case study, compliance determination or certification.",
    10,
  );
  y -= 12;
  write(
    "Scope: one leafy greens receipt, one short shipment and a mock trace. Review order reflects operational impact.",
    11,
  );
  for (const [priority, title, finding, correction, accept] of sample) {
    y -= 20;
    write(priority.toUpperCase(), 10, true);
    write(title, 16, true);
    write("Finding and missing evidence: " + finding);
    write("Recommended correction: " + correction);
    write("Acceptance test: " + accept);
  }
  if (y < 60) throw Error("Sample report too long");
  y = 40;
  write(
    "hawva.io/contact    /    Technical readiness support                                            SIMULATED DATA    /    1 of 1",
    10,
    true,
  );
  return new Response(new Uint8Array(await pdf.save()), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition":
        'attachment; filename="Hawva-simulated-assessment.pdf"',
    },
  });
}
