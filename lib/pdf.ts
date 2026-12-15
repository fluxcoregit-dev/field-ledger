import { PDFDocument, ParseSpeeds } from "pdf-lib";

import { CombineError } from "@/lib/types";

const A4_WIDTH = 595.28;
const A4_HEIGHT = 841.89;

export async function openPdf(
  bytes: Uint8Array,
  speed: "fast" | "fastest" = "fast",
): Promise<PDFDocument> {
  try {
    return await PDFDocument.load(bytes, {
      ignoreEncryption: false,
      parseSpeed: speed === "fastest" ? ParseSpeeds.Fastest : ParseSpeeds.Fast,
      updateMetadata: false,
    });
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
  return PDFDocument.create({ updateMetadata: false });
}

export async function appendPdf(
  target: PDFDocument,
  bytes: Uint8Array,
  options?: {
    fastest?: boolean;
    onPages?: (done: number, total: number) => void;
  },
): Promise<number> {
  const source = await openPdf(bytes, options?.fastest ? "fastest" : "fast");
  const indices = source.getPageIndices();
  const total = indices.length;
  if (total === 0) {
    options?.onPages?.(0, 0);
    return 0;
  }

  options?.onPages?.(0, total);
  const chunkSize = 8;
  let done = 0;
  for (let start = 0; start < total; start += chunkSize) {
    const copied = await target.copyPages(
      source,
      indices.slice(start, start + chunkSize),
    );
    for (const page of copied) target.addPage(page);
    done += copied.length;
    options?.onPages?.(done, total);
  }
  return total;
}

function isJpeg(bytes: Uint8Array): boolean {
  return bytes.length > 2 && bytes[0] === 0xff && bytes[1] === 0xd8;
}

export async function appendRasterPage(
  target: PDFDocument,
  bytes: Uint8Array,
  size?: { width: number; height: number },
): Promise<void> {
  const image = isJpeg(bytes)
    ? await target.embedJpg(bytes)
    : await target.embedPng(bytes);
  const width = size?.width ?? A4_WIDTH;
  const height = size?.height ?? A4_HEIGHT;
  const page = target.addPage([width, height]);
  page.drawImage(image, { x: 0, y: 0, width, height });
}

export async function appendPngPage(
  target: PDFDocument,
  png: Uint8Array,
  size?: { width: number; height: number },
): Promise<void> {
  await appendRasterPage(target, png, size);
}

export async function finishPdf(
  pdf: PDFDocument,
  title: string,
  objectsPerTick = 200,
): Promise<Uint8Array> {
  pdf.setTitle(title.replace(/\.pdf$/i, ""));
  pdf.setAuthor("");
  pdf.setCreator("Folio");
  pdf.setProducer("Folio");
  return pdf.save({
    useObjectStreams: true,
    addDefaultPage: false,
    updateFieldAppearances: false,
    objectsPerTick,
  });
}
