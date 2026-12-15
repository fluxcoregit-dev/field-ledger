import { docxToWordPages } from "@/lib/docx-pages";
import type { FileKind } from "@/lib/files";
import { canvasMeasurer, loadFolioFonts } from "@/lib/fonts";
import { layoutPhotoPage } from "@/lib/layout";
import { paintPage } from "@/lib/paint";
import {
  appendPdf,
  appendRasterPage,
  createPdf,
  finishPdf,
} from "@/lib/pdf";
import { Merger } from "@/lib/pdf-job";
import { CombineError, type Measurer } from "@/lib/types";

export type CombineInput = {
  name: string;
  kind: FileKind;
  read: () => Promise<ArrayBuffer>;
};

export type CombineProgress = {
  message: string;
  ratio: number;
};

type PageSink = {
  addPdf: (
    buffer: ArrayBuffer,
    onPages?: (done: number, total: number) => void,
  ) => Promise<number>;
  addImage: (
    bytes: Uint8Array,
    size?: { width: number; height: number },
  ) => Promise<void>;
  finish: (title: string) => Promise<{ bytes: Uint8Array; pages: number }>;
  stop: () => void;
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

function ownBuffer(bytes: Uint8Array): ArrayBuffer {
  if (
    bytes.byteOffset === 0 &&
    bytes.byteLength === bytes.buffer.byteLength &&
    bytes.buffer instanceof ArrayBuffer
  ) {
    return bytes.buffer;
  }
  return bytes.buffer.slice(
    bytes.byteOffset,
    bytes.byteOffset + bytes.byteLength,
  ) as ArrayBuffer;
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

async function imageToJpeg(
  buffer: ArrayBuffer,
  failureName: string,
  label: string | undefined,
  measure: Measurer,
): Promise<Uint8Array> {
  const url = URL.createObjectURL(new Blob([buffer]));
  try {
    const image = await loadImageElement(
      url,
      `Couldn't open "${failureName}". Save it as a JPG or PNG and add that.`,
    );
    const page = layoutPhotoPage(
      url,
      image.naturalWidth || 1,
      image.naturalHeight || 1,
      label,
      measure,
    );
    return paintPage(page, new Map([[url, image]]));
  } finally {
    URL.revokeObjectURL(url);
  }
}

function mainSink(): PageSink {
  let pdfPromise: ReturnType<typeof createPdf> | null = null;
  let pages = 0;

  async function pdf() {
    pdfPromise ??= createPdf();
    return pdfPromise;
  }

  return {
    async addPdf(buffer, onPages) {
      const added = await appendPdf(await pdf(), new Uint8Array(buffer), {
        onPages,
      });
      pages += added;
      return added;
    },
    async addImage(bytes, size) {
      await appendRasterPage(await pdf(), bytes, size);
      pages += 1;
    },
    async finish(title) {
      const bytes = await finishPdf(await pdf(), title);
      return { bytes, pages };
    },
    stop() {
      pdfPromise = null;
    },
  };
}

function workerSink(merger: Merger): PageSink {
  return {
    addPdf: (buffer, onPages) => merger.addPdf(buffer, onPages),
    addImage: async (bytes, size) => {
      await merger.addImage(ownBuffer(bytes), size);
    },
    finish: (title) => merger.finish(title),
    stop: () => merger.stop(),
  };
}

async function runCombine(
  items: CombineInput[],
  options: {
    title: string;
    labelImages: boolean;
    onProgress?: (update: CombineProgress) => void;
  },
  sink: PageSink,
): Promise<{ bytes: Uint8Array; pageCount: number }> {
  const captionImages =
    options.labelImages && items.some((item) => item.kind === "image");
  if (captionImages) await loadFolioFonts();
  const measure: Measurer = captionImages ? canvasMeasurer() : () => 0;

  try {
    for (let index = 0; index < items.length; index += 1) {
      const item = items[index];
      const report = (message: string, inner = 0) => {
        options.onProgress?.({
          message,
          ratio: Math.min(0.98, (index + inner) / items.length),
        });
      };

      await yieldToBrowser();
      if (item.kind === "pdf") {
        report(`Copying ${item.name}`);
        await sink.addPdf(await item.read(), (done, total) => {
          report(`Copying ${item.name}`, total === 0 ? 1 : done / total);
        });
        continue;
      }

      if (item.kind === "image") {
        report(`Adding ${item.name}`);
        const jpeg = await imageToJpeg(
          await item.read(),
          item.name,
          options.labelImages ? item.name : undefined,
          measure,
        );
        await sink.addImage(jpeg);
        continue;
      }

      report(`Keeping the formatting in ${item.name}`);
      const pages = await docxToWordPages(await item.read());
      for (let pageIndex = 0; pageIndex < pages.length; pageIndex += 1) {
        const page = pages[pageIndex];
        report(
          `Keeping the formatting in ${item.name}`,
          (pageIndex + 1) / pages.length,
        );
        await sink.addImage(page.png, {
          width: page.width,
          height: page.height,
        });
      }
    }

    options.onProgress?.({ message: "Saving the PDF", ratio: 0.98 });
    const result = await sink.finish(options.title);
    return { bytes: result.bytes, pageCount: result.pages };
  } finally {
    sink.stop();
  }
}

export async function combineDocuments(
  items: CombineInput[],
  options: {
    title: string;
    labelImages: boolean;
    onProgress?: (update: CombineProgress) => void;
  },
): Promise<{ bytes: Uint8Array; pageCount: number }> {
  if (items.length === 0) {
    throw new CombineError("Add at least one file first.");
  }

  const merger = await Merger.start();
  const sink = merger ? workerSink(merger) : mainSink();
  return runCombine(items, options, sink);
}

export function downloadPdf(bytes: Uint8Array, filename: string) {
  const url = URL.createObjectURL(
    new Blob([ownBuffer(bytes)], { type: "application/pdf" }),
  );
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  const holdMs = bytes.byteLength > 20 * 1024 * 1024 ? 120_000 : 2_000;
  window.setTimeout(() => URL.revokeObjectURL(url), holdMs);
}
