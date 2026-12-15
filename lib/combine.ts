import { docxToWordPages } from "@/lib/docx-pages";
import type { FileKind } from "@/lib/files";
import { canvasMeasurer, loadFolioFonts } from "@/lib/fonts";
import { layoutPhotoPage } from "@/lib/layout";
import { paintPage } from "@/lib/paint";
import { appendPdf, appendPngPage, createPdf, finishPdf } from "@/lib/pdf";
import { CombineError } from "@/lib/types";

export type CombineInput = {
  name: string;
  kind: FileKind;
  read: () => Promise<Uint8Array>;
};

function yieldToBrowser(): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, 0);
  });
}

export function isOutOfMemory(error: unknown): boolean {
  if (!(error instanceof Error)) return false;
  return (
    error instanceof RangeError ||
    /array buffer allocation|out of memory|invalid array length/i.test(
      error.message,
    )
  );
}

function blobFromBytes(bytes: Uint8Array): Blob {
  const copy = new Uint8Array(bytes.byteLength);
  copy.set(bytes);
  return new Blob([copy]);
}

function loadImageElement(src: string, failure: string): Promise<HTMLImageElement> {
  const image = new Image();
  const done = new Promise<void>((resolve, reject) => {
    image.onload = () => resolve();
    image.onerror = () => reject(new CombineError(failure));
  });
  image.src = src;
  return done.then(() => image);
}

export async function combineDocuments(
  items: CombineInput[],
  options: {
    title: string;
    labelImages: boolean;
    onProgress?: (message: string) => void;
  },
): Promise<{ bytes: Uint8Array; pageCount: number }> {
  if (items.length === 0) {
    throw new CombineError("Add at least one file first.");
  }

  await loadFolioFonts();
  const measure = canvasMeasurer();
  const pdf = await createPdf();
  let pageCount = 0;
  const urls: string[] = [];

  try {
    for (const item of items) {
      await yieldToBrowser();
      options.onProgress?.(`Adding ${item.name}`);
      const bytes = await item.read();
      if (item.kind === "pdf") {
        options.onProgress?.(`Copying ${item.name}`);
        pageCount += await appendPdf(pdf, bytes);
        continue;
      }

      if (item.kind === "image") {
        const url = URL.createObjectURL(blobFromBytes(bytes));
        urls.push(url);
        const image = await loadImageElement(
          url,
          "Couldn't open this picture. Save it as a JPG or PNG and add that.",
        );
        const page = layoutPhotoPage(
          url,
          image.naturalWidth || 1,
          image.naturalHeight || 1,
          options.labelImages ? item.name : undefined,
          measure,
        );
        const png = await paintPage(page, new Map([[url, image]]));
        await appendPngPage(pdf, png);
        pageCount += 1;
        continue;
      }

      options.onProgress?.(`Keeping the formatting in ${item.name}`);
      const pages = await docxToWordPages(bytes);
      for (const page of pages) {
        await appendPngPage(pdf, page.png, {
          width: page.width,
          height: page.height,
        });
        pageCount += 1;
      }
    }
  } finally {
    for (const url of urls) URL.revokeObjectURL(url);
  }

  options.onProgress?.("Saving the PDF");
  const bytes = await finishPdf(pdf, options.title);
  return { bytes, pageCount };
}

export function downloadPdf(bytes: Uint8Array, filename: string) {
  const url = URL.createObjectURL(blobFromBytes(bytes));
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  const holdMs = bytes.byteLength > 20 * 1024 * 1024 ? 120_000 : 2_000;
  window.setTimeout(() => URL.revokeObjectURL(url), holdMs);
}
