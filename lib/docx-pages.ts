import { CombineError } from "@/lib/types";

export type WordPage = {
  png: Uint8Array;
  width: number;
  height: number;
};

const CSS_PX_TO_PT = 72 / 96;

function copyBuffer(bytes: Uint8Array): ArrayBuffer {
  return bytes.buffer.slice(
    bytes.byteOffset,
    bytes.byteOffset + bytes.byteLength,
  ) as ArrayBuffer;
}

function mountFrame(): { iframe: HTMLIFrameElement; document: Document } {
  const iframe = document.createElement("iframe");
  iframe.setAttribute("aria-hidden", "true");
  iframe.title = "";
  iframe.style.cssText =
    "position:fixed;left:0;top:0;width:1400px;height:2600px;border:0;opacity:0;pointer-events:none;";
  document.body.appendChild(iframe);
  const frameDocument = iframe.contentDocument;
  if (!frameDocument) {
    iframe.remove();
    throw new CombineError("Couldn't open this Word file.");
  }
  frameDocument.open();
  frameDocument.write(
    "<!DOCTYPE html><html><head><meta charset=\"utf-8\"></head><body style=\"margin:0;background:#ffffff;\"></body></html>",
  );
  frameDocument.close();
  return { iframe, document: frameDocument };
}

function isMostlyBlank(canvas: HTMLCanvasElement): boolean {
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) return false;
  const { data } = context.getImageData(0, 0, canvas.width, canvas.height);
  let ink = 0;
  for (let index = 0; index < data.length; index += 4 * 24) {
    if (data[index] < 248 || data[index + 1] < 248 || data[index + 2] < 248) {
      ink += 1;
      if (ink > 12) return false;
    }
  }
  return true;
}

function protectFontMetrics(): () => void {
  // The page's CSS turns images into blocks. The page renderer measures a
  // 1px image to find the text baseline, and a block image sits on the next
  // line, which drops every line of Word text.
  const style = document.createElement("style");
  style.textContent = `
    img[width="1"][height="1"] {
      display: inline !important;
      width: 1px !important;
      height: 1px !important;
      max-width: none !important;
    }
  `;
  document.head.appendChild(style);
  return () => style.remove();
}

async function waitForFrame(frameDocument: Document) {
  await frameDocument.fonts?.ready;
  const images = [...frameDocument.images];
  await Promise.all(
    images.map((image) =>
      image.decode?.().catch(() => undefined) ?? Promise.resolve(),
    ),
  );
}

export async function docxToWordPages(bytes: Uint8Array): Promise<WordPage[]> {
  if (typeof document === "undefined") {
    throw new CombineError("Word files can only be formatted in the browser.");
  }

  const [{ renderAsync }, html2canvasModule] = await Promise.all([
    import("docx-preview"),
    import("html2canvas"),
  ]);
  const html2canvas = html2canvasModule.default;
  const { iframe, document: frameDocument } = mountFrame();
  let releaseFontMetrics = () => {};

  try {
    await renderAsync(copyBuffer(bytes), frameDocument.body, frameDocument.head, {
      className: "docx",
      inWrapper: true,
      breakPages: true,
      ignoreLastRenderedPageBreak: true,
      renderHeaders: true,
      renderFooters: true,
      renderFootnotes: true,
      renderEndnotes: true,
      useBase64URL: true,
      ignoreFonts: false,
    });
    await waitForFrame(frameDocument);

    const sections = [...frameDocument.querySelectorAll("section.docx")];
    if (sections.length === 0) {
      throw new CombineError(
        "This Word file didn't contain any pages we could keep.",
      );
    }

    releaseFontMetrics = protectFontMetrics();
    const pages: WordPage[] = [];
    for (const section of sections) {
      const element = section as HTMLElement;
      element.style.boxShadow = "none";
      element.style.margin = "0";
      const widthPx = element.offsetWidth || element.scrollWidth;
      const heightPx = element.offsetHeight || element.scrollHeight;
      if (widthPx < 20 || heightPx < 20) continue;

      const canvas = await html2canvas(element, {
        backgroundColor: "#ffffff",
        scale: 2,
        useCORS: true,
        logging: false,
        windowWidth: widthPx,
        windowHeight: heightPx,
      });
      if (pages.length > 0 && isMostlyBlank(canvas)) continue;

      const blob = await new Promise<Blob | null>((resolve) => {
        canvas.toBlob((value) => resolve(value), "image/png");
      });
      if (!blob) throw new CombineError("Couldn't save a page from this Word file.");
      pages.push({
        png: new Uint8Array(await blob.arrayBuffer()),
        width: widthPx * CSS_PX_TO_PT,
        height: heightPx * CSS_PX_TO_PT,
      });
    }

    if (pages.length === 0) {
      throw new CombineError(
        "This Word file didn't contain any pages we could keep.",
      );
    }
    return pages;
  } catch (error) {
    if (error instanceof CombineError) throw error;
    throw new CombineError(
      "Couldn't keep this Word file's formatting. If it is an older .doc, save it as .docx and add that.",
    );
  } finally {
    releaseFontMetrics();
    iframe.remove();
  }
}
