import { blocksFromHtml, imageSources } from "@/lib/blocks";
import { docxToHtml } from "@/lib/docx";
import type { FileKind } from "@/lib/files";
import { canvasMeasurer, loadFolioFonts } from "@/lib/fonts";
import { layoutBlocks, layoutPhotoPage } from "@/lib/layout";
import { paintPage } from "@/lib/paint";
import { appendPdf, appendPngPage, createPdf, finishPdf } from "@/lib/pdf";
import { CombineError } from "@/lib/types";

export type CombineInput = {
  name: string;
  kind: FileKind;
  bytes: Uint8Array;
};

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
      options.onProgress?.(`Adding ${item.name}`);
      if (item.kind === "pdf") {
        pageCount += await appendPdf(pdf, item.bytes);
        continue;
      }

      if (item.kind === "image") {
        const url = URL.createObjectURL(blobFromBytes(item.bytes));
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

      options.onProgress?.(`Laying out ${item.name}`);
      const html = await docxToHtml(item.bytes);
      const blocks = blocksFromHtml(html);
      const images = new Map<string, CanvasImageSource>();
      const sizes = new Map<string, { width: number; height: number }>();
      for (const src of imageSources(blocks)) {
        const image = await loadImageElement(
          src,
          "Couldn't read a picture inside this Word file.",
        );
        images.set(src, image);
        sizes.set(src, {
          width: image.naturalWidth || 1,
          height: image.naturalHeight || 1,
        });
      }
      const pages = layoutBlocks(blocks, measure, sizes);
      if (pages.length === 0) {
        throw new CombineError(
          "This Word file didn't contain any text or pictures we could read.",
        );
      }
      for (const page of pages) {
        await appendPngPage(pdf, await paintPage(page, images));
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
  window.setTimeout(() => URL.revokeObjectURL(url), 2000);
}
