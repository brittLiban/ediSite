import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import {
  caution,
  scoring,
  followUp,
  stages,
  type Result,
} from "./readiness.ts";
export async function makeReport(result: Result) {
  const pdf = await PDFDocument.create();
  pdf.setTitle("Hawva | FSMA 204 technical readiness");
  const regular = await pdf.embedFont(StandardFonts.Helvetica);
  const bold = await pdf.embedFont(StandardFonts.HelveticaBold);
  const green = rgb(0, 0.31, 0.275),
    ink = rgb(0.07, 0.18, 0.17);
  for (const [index, stage] of stages.entries()) {
    const page = pdf.addPage([612, 792]);
    let y = 746;
    function write(text: string, size = 11, heavy = false, x = 44) {
      const font = heavy ? bold : regular;
      let line = "";
      function flush() {
        page.drawText(line, { x, y, size, font, color: heavy ? green : ink });
        y -= size + 4;
        line = "";
      }
      for (const word of text.split(" ")) {
        if (font.widthOfTextAtSize(line + " " + word, size) > 568 - x) flush();
        line += (line ? " " : "") + word;
      }
      flush();
    }
    write(
      "HAWVA    /    FSMA 204     +     TECHNICAL READINESS                                         " +
        new Date().toISOString().slice(0, 10),
      10,
      true,
    );
    y -= 21;
    write(stage, 23, true);
    y -= 6;
    write(
      "Yes answers " +
        result.score +
        "%    /    " +
        result.yes +
        " of 12    /    " +
        result.gaps.length +
        " to review",
      13,
      true,
    );
    write(scoring, 10);
    y -= 6;
    write(
      !result.scopeConfirmed
        ? "First confirm food coverage and exemptions with a regulatory advisor."
        : result.gaps.length
          ? "Start with " + result.gaps[0].name + "."
          : followUp,
      11,
      true,
    );
    y -= 17;
    for (const item of result.items.filter((x) => x.stage === stage)) {
      write(
        item.name +
          "  /  " +
          item.answer +
          "  /  " +
          item.kind +
          (item.section ? "  /  Sec. " + item.section : ""),
        11,
        true,
      );
      write(item.question, 10);
      write(
        (item.answer === "Yes" ? "Keep testing: " : "Next step: ") +
          item.action,
        11,
      );
      y -= 15;
    }
    if (y < 95) throw Error("Report layout overflow");
    y = 86;
    write(caution, 10);
    y = 39;
    write(
      "hawva.io/contact    /    Free 15-minute consultation                                                     " +
        (index + 1) +
        " of 3",
      10,
      true,
    );
  }
  return pdf.save();
}
