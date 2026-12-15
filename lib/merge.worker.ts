import {
  appendPdf,
  appendRasterPage,
  createPdf,
  finishPdf,
  openPdf,
} from "./pdf";
import { CombineError } from "./types";

type Incoming =
  | { op: "start"; id: number }
  | { op: "count"; id: number; bytes: ArrayBuffer }
  | { op: "pdf"; id: number; bytes: ArrayBuffer }
  | {
      op: "image";
      id: number;
      bytes: ArrayBuffer;
      width?: number;
      height?: number;
    }
  | { op: "finish"; id: number; title: string };

type Outgoing =
  | { op: "ready"; id: number }
  | { op: "count"; id: number; pages: number }
  | { op: "tick"; id: number; done: number; total: number }
  | { op: "added"; id: number; pages: number }
  | { op: "finished"; id: number; bytes: ArrayBuffer; pages: number }
  | { op: "error"; id: number; message: string };

const scope = globalThis as unknown as {
  onmessage: ((event: MessageEvent<Incoming>) => void) | null;
  postMessage: (message: Outgoing, transfer?: Transferable[]) => void;
};

let pdf: Awaited<ReturnType<typeof createPdf>> | null = null;
let pageCount = 0;

function failureMessage(error: unknown): string {
  if (error instanceof CombineError || error instanceof RangeError) {
    return error.message;
  }
  if (
    error instanceof Error &&
    /out of memory|array buffer allocation|invalid array length/i.test(
      error.message,
    )
  ) {
    return error.message;
  }
  return "Couldn't add this file.";
}

scope.onmessage = (event) => {
  void handle(event.data);
};

async function handle(message: Incoming) {
  try {
    if (message.op === "start") {
      pdf = await createPdf();
      pageCount = 0;
      scope.postMessage({ op: "ready", id: message.id });
      return;
    }

    if (message.op === "count") {
      const counted = await openPdf(new Uint8Array(message.bytes), "fastest");
      scope.postMessage({
        op: "count",
        id: message.id,
        pages: counted.getPageCount(),
      });
      return;
    }

    if (!pdf) {
      scope.postMessage({
        op: "error",
        id: message.id,
        message: "Couldn't start the PDF.",
      });
      return;
    }

    if (message.op === "pdf") {
      const added = await appendPdf(pdf, new Uint8Array(message.bytes), {
        fastest: true,
        onPages: (done, total) => {
          scope.postMessage({ op: "tick", id: message.id, done, total });
        },
      });
      pageCount += added;
      scope.postMessage({ op: "added", id: message.id, pages: added });
      return;
    }

    if (message.op === "image") {
      await appendRasterPage(
        pdf,
        new Uint8Array(message.bytes),
        message.width && message.height
          ? { width: message.width, height: message.height }
          : undefined,
      );
      pageCount += 1;
      scope.postMessage({ op: "added", id: message.id, pages: 1 });
      return;
    }

    const saved = await finishPdf(pdf, message.title, 5_000);
    const bytes = saved.buffer.slice(
      saved.byteOffset,
      saved.byteOffset + saved.byteLength,
    ) as ArrayBuffer;
    const pages = pageCount;
    pdf = null;
    pageCount = 0;
    scope.postMessage({ op: "finished", id: message.id, bytes, pages }, [
      bytes,
    ]);
  } catch (error) {
    scope.postMessage({
      op: "error",
      id: message.id,
      message: failureMessage(error),
    });
  }
}
