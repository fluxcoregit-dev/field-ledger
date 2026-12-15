import { CombineError } from "@/lib/types";

type WorkerResponse =
  | { op: "ready"; id: number }
  | { op: "count"; id: number; pages: number }
  | { op: "tick"; id: number; done: number; total: number }
  | { op: "added"; id: number; pages: number }
  | { op: "finished"; id: number; bytes: ArrayBuffer; pages: number }
  | { op: "error"; id: number; message: string };

function workerError(message: string): Error {
  if (
    /out of memory|array buffer allocation|invalid array length/i.test(message)
  ) {
    return new RangeError(message);
  }
  return new CombineError(message);
}

function openWorker(): Worker | null {
  if (typeof Worker === "undefined") return null;
  try {
    return new Worker(new URL("./merge.worker.ts", import.meta.url));
  } catch {
    return null;
  }
}

export function countPdfPagesOffThread(buffer: ArrayBuffer): Promise<number> {
  const worker = openWorker();
  if (!worker) {
    return import("./pdf").then(({ countPdfPages }) =>
      countPdfPages(new Uint8Array(buffer)),
    );
  }

  return new Promise((resolve, reject) => {
    let settled = false;
    const finish = (error?: Error, pages?: number) => {
      if (settled) return;
      settled = true;
      worker.terminate();
      if (error) reject(error);
      else resolve(pages ?? 0);
    };
    worker.onerror = () => {
      finish(
        new CombineError("Couldn't read this PDF. It may be damaged."),
      );
    };
    worker.onmessage = (event: MessageEvent<WorkerResponse>) => {
      const data = event.data;
      if (data.op === "count") finish(undefined, data.pages);
      else if (data.op === "error") finish(workerError(data.message));
    };
    worker.postMessage({ op: "count", id: 1, bytes: buffer }, [buffer]);
  });
}

type Pending = {
  resolve: (value: unknown) => void;
  reject: (error: Error) => void;
  onPages?: (done: number, total: number) => void;
};

export class Merger {
  private worker: Worker;
  private nextId = 1;
  private pending = new Map<number, Pending>();

  private constructor(worker: Worker) {
    this.worker = worker;
    worker.onmessage = (event: MessageEvent<WorkerResponse>) => {
      const data = event.data;
      if (data.op === "tick") {
        this.pending.get(data.id)?.onPages?.(data.done, data.total);
        return;
      }
      const pending = this.pending.get(data.id);
      if (!pending) return;
      this.pending.delete(data.id);
      if (data.op === "error") {
        pending.reject(workerError(data.message));
        return;
      }
      if (data.op === "ready") pending.resolve(undefined);
      else if (data.op === "added") pending.resolve(data.pages);
      else if (data.op === "finished") {
        pending.resolve({
          bytes: new Uint8Array(data.bytes),
          pages: data.pages,
        });
      }
    };
    worker.onerror = () => {
      const error = new CombineError(
        "Couldn't build the PDF in the background.",
      );
      for (const pending of this.pending.values()) pending.reject(error);
      this.pending.clear();
    };
  }

  static start(): Promise<Merger | null> {
    const worker = openWorker();
    if (!worker) return Promise.resolve(null);

    const merger = new Merger(worker);
    return new Promise((resolve) => {
      const timer = setTimeout(() => {
        merger.stop();
        resolve(null);
      }, 20_000);
      merger
        .request({ op: "start" })
        .then(() => {
          clearTimeout(timer);
          resolve(merger);
        })
        .catch(() => {
          clearTimeout(timer);
          merger.stop();
          resolve(null);
        });
    });
  }

  private request(
    message: Record<string, unknown>,
    transfer?: Transferable[],
    onPages?: (done: number, total: number) => void,
  ): Promise<unknown> {
    const id = this.nextId++;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject, onPages });
      this.worker.postMessage({ ...message, id }, transfer ?? []);
    });
  }

  addPdf(
    buffer: ArrayBuffer,
    onPages?: (done: number, total: number) => void,
  ): Promise<number> {
    return this.request({ op: "pdf", bytes: buffer }, [buffer], onPages).then(
      (pages) => pages as number,
    );
  }

  addImage(
    buffer: ArrayBuffer,
    size?: { width: number; height: number },
  ): Promise<void> {
    return this.request(
      {
        op: "image",
        bytes: buffer,
        width: size?.width,
        height: size?.height,
      },
      [buffer],
    ).then(() => undefined);
  }

  finish(title: string): Promise<{ bytes: Uint8Array; pages: number }> {
    return this.request({ op: "finish", title }).then(
      (result) => result as { bytes: Uint8Array; pages: number },
    );
  }

  stop() {
    this.worker.terminate();
    for (const pending of this.pending.values()) {
      pending.reject(new CombineError("Stopped"));
    }
    this.pending.clear();
  }
}
