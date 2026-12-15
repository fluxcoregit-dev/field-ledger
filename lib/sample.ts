import { PDFDocument, StandardFonts } from "pdf-lib";

export async function appendixPdfBytes(): Promise<Uint8Array> {
  const pdf = await PDFDocument.create();
  const page = pdf.addPage();
  const font = await pdf.embedFont(StandardFonts.TimesRoman);
  const bold = await pdf.embedFont(StandardFonts.TimesRomanBold);
  page.drawText("Sources", { x: 72, y: 740, size: 28, font: bold });
  page.drawText("1. A school textbook chapter on the water cycle.", {
    x: 72,
    y: 690,
    size: 14,
    font,
  });
  page.drawText("2. Notes from the class experiment.", {
    x: 72,
    y: 664,
    size: 14,
    font,
  });
  return pdf.save();
}

export async function coverImageFile(): Promise<File> {
  const canvas = document.createElement("canvas");
  canvas.width = 900;
  canvas.height = 1200;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Couldn't draw the sample cover.");

  context.fillStyle = "#1f4d3a";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = "#e7c56a";
  context.beginPath();
  context.arc(700, 220, 70, 0, Math.PI * 2);
  context.fill();
  context.strokeStyle = "#f4efe6";
  context.lineWidth = 8;
  context.beginPath();
  context.moveTo(120, 760);
  context.bezierCurveTo(240, 680, 360, 840, 480, 760);
  context.bezierCurveTo(600, 680, 720, 840, 800, 760);
  context.stroke();
  context.fillStyle = "#f6f1e7";
  context.font = "600 72px Georgia, serif";
  context.fillText("The water", 90, 460);
  context.fillText("cycle", 90, 550);
  context.font = "32px Georgia, serif";
  context.fillStyle = "#d7e4db";
  context.fillText("Class project", 94, 630);

  const blob = await new Promise<Blob | null>((resolve) => {
    canvas.toBlob((value) => resolve(value), "image/png");
  });
  if (!blob) throw new Error("Couldn't draw the sample cover.");
  return new File([blob], "01-cover.png", { type: "image/png" });
}
