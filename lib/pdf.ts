import { PDFDocument } from "pdf-lib";

import { CombineError } from "@/lib/types";

const A4_WIDTH = 595.28;
const A4_HEIGHT = 841.89;

function copyBytes(bytes: Uint8Array): Uint8Array {
  return Uint8Array.from(bytes);
}

export async function openPdf(bytes: Uint8Array): Promise<PDFDocument> {
  try {
    return await PDFDocument.load(copyBytes(bytes), { ignoreEncryption: false });
  } catch (error) {
    const message = error instanceof Error ? error.message : "";
    if (/encrypt/i.test(message)) {
      throw new CombineError(
        "This PDF is locked with a password. Unlock it, then add it again.",
      );
    }
    throw new CombineError("Couldn't read this PDF. It may be damaged.");
  }
}

export async function countPdfPages(bytes: Uint8Array): Promise<number> {
  const pdf = await openPdf(bytes);
  return pdf.getPageCount();
}

export function createPdf(): Promise<PDFDocument> {
  return PDFDocument.create();
}

export async function appendPdf(
  target: PDFDocument,
  bytes: Uint8Array,
): Promise<number> {
  const source = await openPdf(bytes);
  const pages = await target.copyPages(source, source.getPageIndices());
  for (const page of pages) target.addPage(page);
  return pages.length;
}

export async function appendPngPage(
  target: PDFDocument,
  png: Uint8Array,
): Promise<void> {
  const image = await target.embedPng(copyBytes(png));
  const page = target.addPage([A4_WIDTH, A4_HEIGHT]);
  page.drawImage(image, {
    x: 0,
    y: 0,
    width: A4_WIDTH,
    height: A4_HEIGHT,
  });
}

export async function finishPdf(
  pdf: PDFDocument,
  title: string,
): Promise<Uint8Array> {
  pdf.setTitle(title.replace(/\.pdf$/i, ""));
  pdf.setAuthor("");
  pdf.setCreator("Folio");
  pdf.setProducer("Folio");
  return pdf.save();
}
