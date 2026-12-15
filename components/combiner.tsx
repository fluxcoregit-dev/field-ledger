"use client";

import {
  ChevronDown,
  ChevronUp,
  Download,
  FileImage,
  FileText,
  FileType,
  X,
} from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  acceptFiles,
  classify,
  formatBytes,
  kindLabel,
  PDF_PAGE_COUNT_LIMIT,
  pdfFileName,
  reorder,
  type FileKind,
} from "@/lib/files";
import { appendixPdfBytes, coverImageFile } from "@/lib/sample";
import { CombineError } from "@/lib/types";

type BinderItem = {
  id: string;
  file: File;
  kind: FileKind;
  pages?: number;
  problem?: string;
};

const ACCEPT =
  ".pdf,.docx,.doc,.png,.jpg,.jpeg,.webp,.gif,.bmp,.tif,.tiff,.svg,.heic,image/*,application/pdf";

function fileIcon(kind: FileKind) {
  if (kind === "image") return FileImage;
  if (kind === "docx") return FileText;
  return FileType;
}

function pageSummary(item: BinderItem): string {
  if (item.kind === "image") return "1 page";
  if (item.kind === "pdf") {
    if (item.pages === 1) return "1 page";
    if (item.pages) return `${item.pages} pages`;
    if (item.file.size > PDF_PAGE_COUNT_LIMIT) return "kept whole";
    return "PDF";
  }
  return "Word document";
}

function knownPages(items: BinderItem[]): string {
  const counted = items.reduce((sum, item) => {
    if (item.kind === "image") return sum + 1;
    if (item.kind === "pdf" && item.pages) return sum + item.pages;
    return sum;
  }, 0);
  const wordFiles = items.filter((item) => item.kind === "docx").length;
  if (counted === 0 && wordFiles === 0) return "Nothing in the PDF yet";
  const pages =
    counted === 0 ? "" : `${counted} ${counted === 1 ? "page" : "pages"}`;
  const words =
    wordFiles === 0
      ? ""
      : `${wordFiles} Word ${wordFiles === 1 ? "file" : "files"}`;
  if (pages && words) return `${pages}, plus ${words}`;
  return pages || words;
}

export function Combiner() {
  const inputId = useId();
  const fileInput = useRef<HTMLInputElement>(null);
  const [items, setItems] = useState<BinderItem[]>([]);
  const [name, setName] = useState("project-submission");
  const [labelImages, setLabelImages] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [working, setWorking] = useState(false);
  const [ratio, setRatio] = useState(0);
  const [status, setStatus] = useState("");
  const [problem, setProblem] = useState("");
  const [loadingSample, setLoadingSample] = useState(false);

  useEffect(() => {
    const stop = () => setDragging(false);
    window.addEventListener("dragend", stop);
    window.addEventListener("drop", stop);
    return () => {
      window.removeEventListener("dragend", stop);
      window.removeEventListener("drop", stop);
    };
  }, []);

  function addIncoming(files: File[]) {
    const { accepted, rejections } = acceptFiles(
      items.length,
      items.reduce((sum, item) => sum + item.file.size, 0),
      files.map((file) => ({
        name: file.name,
        type: file.type,
        size: file.size,
      })),
    );
    setProblem(rejections.join(" "));
    if (accepted.length === 0) return;

    const next: BinderItem[] = [];
    for (const index of accepted) {
      const file = files[index];
      const kind = classify(file.name, file.type);
      if (!kind.ok) continue;
      next.push({
        id: crypto.randomUUID(),
        file,
        kind: kind.kind,
        pages: kind.kind === "image" ? 1 : undefined,
      });
    }
    setItems((current) => [...current, ...next]);
    setStatus("");
    for (const item of next) {
      if (item.kind === "pdf" && item.file.size <= PDF_PAGE_COUNT_LIMIT) {
        void inspectPdf(item);
      }
    }
  }

  async function inspectPdf(item: BinderItem) {
    try {
      const { countPdfPagesOffThread } = await import("@/lib/pdf-job");
      const pages = await countPdfPagesOffThread(await item.file.arrayBuffer());
      setItems((current) =>
        current.map((entry) =>
          entry.id === item.id ? { ...entry, pages } : entry,
        ),
      );
    } catch (error) {
      const message =
        error instanceof CombineError
          ? error.message
          : "Couldn't read this PDF. It may be damaged.";
      setItems((current) =>
        current.map((entry) =>
          entry.id === item.id ? { ...entry, problem: message } : entry,
        ),
      );
    }
  }

  async function loadSample() {
    setLoadingSample(true);
    setProblem("");
    setStatus("Loading a sample project…");
    try {
      const cover = await coverImageFile();
      const response = await fetch("/samples/notes.docx");
      if (!response.ok) throw new Error("missing sample");
      const docx = new File([await response.blob()], "02-the-write-up.docx", {
        type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      });
      const appendix = new File(
        [new Uint8Array(await appendixPdfBytes())],
        "03-sources.pdf",
        { type: "application/pdf" },
      );
      addIncoming([cover, docx, appendix]);
      setName("water-cycle-project");
      setStatus("Sample added. The cover comes first, then the write-up, then the sources.");
    } catch {
      setProblem("Couldn't load the sample project. Add your own files instead.");
      setStatus("");
    } finally {
      setLoadingSample(false);
    }
  }

  async function build() {
    if (items.length === 0 || working) return;
    const blocked = items.find((item) => item.problem);
    if (blocked) {
      setProblem(`Remove "${blocked.file.name}" first. ${blocked.problem}`);
      return;
    }

    setWorking(true);
    setRatio(0);
    setProblem("");
    setStatus("Getting the files ready…");
    let currentName = "";
    let outOfMemory: (error: unknown) => boolean = () => false;
    try {
      const loaded = await import("@/lib/combine");
      outOfMemory = loaded.isOutOfMemory;
      const result = await loaded.combineDocuments(
        items.map((item) => ({
          name: item.file.name,
          kind: item.kind,
          read: () => item.file.arrayBuffer(),
        })),
        {
          title: pdfFileName(name),
          labelImages,
          onProgress: ({ message, ratio: nextRatio }) => {
            const match = items.find((item) => message.endsWith(item.file.name));
            currentName = match?.file.name ?? currentName;
            setStatus(message);
            setRatio(nextRatio);
          },
        },
      );
      const filename = pdfFileName(name);
      loaded.downloadPdf(result.bytes, filename);
      const pages = `${result.pageCount} ${result.pageCount === 1 ? "page" : "pages"}`;
      setStatus(`Downloaded ${filename}, ${pages}.`);
    } catch (error) {
      if (outOfMemory(error)) {
        setProblem(
          currentName
            ? `"${currentName}" used up the memory in this browser. Close other tabs, then try fewer large PDFs.`
            : "This browser ran out of memory. Close other tabs, then try fewer large PDFs.",
        );
        setStatus("");
        return;
      }
      const detail =
        error instanceof CombineError
          ? error.message
          : "It may be damaged or in an unexpected format.";
      setProblem(
        currentName
          ? `Couldn't add "${currentName}". ${detail}`
          : detail,
      );
      setStatus("");
    } finally {
      setWorking(false);
    }
  }

  const blocked = items.some((item) => item.problem);

  return (
    <div
      className="flex min-h-full flex-col bg-[#f4efe6] text-[#1e1a16]"
      onDragOver={(event) => {
        if (!Array.from(event.dataTransfer.types).includes("Files")) return;
        event.preventDefault();
        if (!working) setDragging(true);
      }}
      onDrop={(event) => {
        if (!Array.from(event.dataTransfer.types).includes("Files")) return;
        event.preventDefault();
        setDragging(false);
        if (!working) addIncoming(Array.from(event.dataTransfer.files));
      }}
    >
      {dragging ? (
        <div className="pointer-events-none fixed inset-0 z-30 grid place-items-center bg-[#1f4d3a]/92 px-6 text-center text-[#f6f1e7]">
          <p className="font-display text-4xl sm:text-5xl">Drop files to add them</p>
        </div>
      ) : null}

      <header className="border-b border-[#e2d8c8]">
        <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-6 sm:py-8">
          <p className="text-xs font-semibold tracking-[0.18em] text-[#1f4d3a] uppercase">
            One file to hand in
          </p>
          <h1 className="font-display text-4xl leading-none sm:text-5xl">Folio</h1>
          <p className="max-w-2xl text-base leading-relaxed text-[#655d53] sm:text-lg">
            Put the pictures, the Word write-up, and any PDFs into the order
            they should be read. Folio gives you one PDF, and the files never
            leave this browser.
          </p>
        </div>
      </header>

      <main className="mx-auto grid w-full max-w-5xl flex-1 gap-6 px-4 py-6 pb-36 lg:grid-cols-[300px_minmax(0,1fr)]">
        <div className="contents lg:flex lg:flex-col lg:gap-5">
          <label
            htmlFor={inputId}
            className="order-1 flex cursor-pointer flex-col items-start gap-2 rounded-2xl border border-dashed border-[#1f4d3a]/40 bg-[#fbf7f0] px-4 py-5 transition-colors hover:border-[#1f4d3a] lg:order-none"
          >
            <span className="font-medium">Add pictures, Word, or PDF</span>
            <span className="text-sm leading-relaxed text-[#655d53]">
              JPG, PNG, WEBP, GIF, DOCX, and PDF. A cover photo, then the
              report, then extra PDFs is a solid order.
            </span>
            <input
              id={inputId}
              ref={fileInput}
              className="sr-only"
              type="file"
              multiple
              accept={ACCEPT}
              disabled={working}
              onChange={(event) => {
                addIncoming(Array.from(event.target.files ?? []));
                event.target.value = "";
              }}
            />
          </label>

          <Button
            type="button"
            variant="outline"
            className="order-1 h-10 lg:order-none"
            disabled={working || loadingSample}
            onClick={() => void loadSample()}
          >
            {loadingSample ? "Loading sample…" : "Try a sample project"}
          </Button>

          <div className="order-3 flex flex-col gap-5 lg:order-none">
          <ol className="space-y-3 text-sm leading-relaxed">
            <li className="flex gap-3">
              <span className="font-display text-lg leading-none text-[#1f4d3a]">1</span>
              <span>Add every piece of the project.</span>
            </li>
            <li className="flex gap-3">
              <span className="font-display text-lg leading-none text-[#1f4d3a]">2</span>
              <span>Move files so the top of the list is the first page.</span>
            </li>
            <li className="flex gap-3">
              <span className="font-display text-lg leading-none text-[#1f4d3a]">3</span>
              <span>Download one PDF and hand that in.</span>
            </li>
          </ol>

          <label className="flex items-start gap-2 text-sm leading-snug">
            <input
              type="checkbox"
              className="mt-0.5 accent-[#1f4d3a]"
              checked={labelImages}
              disabled={working}
              onChange={(event) => setLabelImages(event.target.checked)}
            />
            <span>Print the file name under each picture</span>
          </label>

          <p className="text-xs leading-relaxed text-[#655d53]">
            Word files keep their own formatting: fonts, colours, alignment,
            tables, headers, and pictures. A few effects, such as text boxes,
            can still look simpler than they do in Word. Older .doc files need
            Save As → Word Document (.docx) first. PDFs up to 400 MB are copied
            in whole, including files over 80 MB. Copying runs in the
            background, so this page stays responsive. A few large PDFs at
            once still need spare memory, and the download is about as large
            as the files you added.
          </p>
          </div>
        </div>

        <section className="order-2 min-w-0 lg:order-none">
          <div className="mb-3 flex items-baseline justify-between gap-3">
            <h2 className="font-display text-2xl">Reading order</h2>
            <p className="text-sm text-[#655d53]">{knownPages(items)}</p>
          </div>

          {problem ? (
            <p
              role="alert"
              className="mb-3 rounded-xl border border-[#9b2c2c]/30 bg-[#f8e8e4] px-3 py-2 text-sm text-[#7a2424]"
            >
              {problem}
            </p>
          ) : null}

          {items.length === 0 ? (
            <div className="rounded-2xl border border-[#e2d8c8] bg-[#fbf7f0] px-5 py-10">
              <div className="relative mx-auto mb-5 h-24 w-20">
                <span className="absolute top-2 left-3 h-20 w-16 rounded-sm border border-[#e2d8c8] bg-[#efe6d6]" />
                <span className="absolute top-1 left-1.5 h-20 w-16 rounded-sm border border-[#e2d8c8] bg-[#f6f0e6]" />
                <span className="absolute top-0 left-0 h-20 w-16 rounded-sm border border-[#d8cdbb] bg-white" />
              </div>
              <p className="text-center text-sm leading-relaxed text-[#655d53]">
                Nothing here yet. Drop the project files, or try the sample to
                see a cover, a write-up, and a sources PDF become one file.
              </p>
            </div>
          ) : (
            <ol className="space-y-2" aria-label="Files in the PDF, first to last">
              {items.map((item, index) => {
                const Icon = fileIcon(item.kind);
                return (
                  <li
                    key={item.id}
                    draggable={!working}
                    onDragStart={(event) => {
                      event.dataTransfer.setData("text/plain", String(index));
                      event.dataTransfer.effectAllowed = "move";
                    }}
                    onDragOver={(event) => {
                      if (Array.from(event.dataTransfer.types).includes("Files")) return;
                      event.preventDefault();
                    }}
                    onDrop={(event) => {
                      if (Array.from(event.dataTransfer.types).includes("Files")) return;
                      event.preventDefault();
                      const from = Number(event.dataTransfer.getData("text/plain"));
                      if (Number.isInteger(from)) {
                        setItems((current) => reorder(current, from, index));
                      }
                    }}
                    className="flex items-center gap-2 rounded-2xl border border-[#e2d8c8] bg-[#fbf7f0] px-2 py-2 sm:gap-3 sm:px-3"
                  >
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#efe6d6] text-sm font-medium">
                      {index + 1}
                    </span>
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#efe8dc] text-[#1f4d3a]">
                      <Icon aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-medium">{item.file.name}</span>
                      <span className="block text-sm text-[#655d53]">
                        {kindLabel(item.kind)} · {formatBytes(item.file.size)} ·{" "}
                        {pageSummary(item)}
                      </span>
                      {item.problem ? (
                        <span className="mt-1 block text-sm text-[#7a2424]">
                          {item.problem}
                        </span>
                      ) : null}
                    </span>
                    <span className="flex shrink-0 flex-col">
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        disabled={working || index === 0}
                        aria-label={`Move ${item.file.name} up`}
                        onClick={() =>
                          setItems((current) => reorder(current, index, index - 1))
                        }
                      >
                        <ChevronUp />
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        disabled={working || index === items.length - 1}
                        aria-label={`Move ${item.file.name} down`}
                        onClick={() =>
                          setItems((current) => reorder(current, index, index + 1))
                        }
                      >
                        <ChevronDown />
                      </Button>
                    </span>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      disabled={working}
                      aria-label={`Remove ${item.file.name}`}
                      onClick={() =>
                        setItems((current) =>
                          current.filter((entry) => entry.id !== item.id),
                        )
                      }
                    >
                      <X />
                    </Button>
                  </li>
                );
              })}
            </ol>
          )}

          {items.length > 0 ? (
            <div className="mt-3 flex justify-end">
              <Button
                type="button"
                variant="ghost"
                disabled={working}
                onClick={() => {
                  setItems([]);
                  setProblem("");
                  setStatus("");
                }}
              >
                Clear list
              </Button>
            </div>
          ) : null}
        </section>
      </main>

      <div className="fixed inset-x-0 bottom-0 z-20 border-t border-[#e2d8c8] bg-[#f4efe6]/95 backdrop-blur">
        {working ? (
          <div
            className="h-1.5 bg-[#e2d8c8]"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(ratio * 100)}
            aria-label="Building the PDF"
          >
            <div
              className="h-full bg-[#1f4d3a] transition-[width] duration-200"
              style={{ width: `${Math.round(ratio * 100)}%` }}
            />
          </div>
        ) : null}
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-end">
          <label className="block min-w-0 flex-1 text-sm">
            <span className="mb-1 block font-medium">Name of the PDF</span>
            <Input
              value={name}
              disabled={working}
              onChange={(event) => setName(event.target.value)}
              aria-describedby="pdf-name-hint"
            />
            <span id="pdf-name-hint" className="sr-only">
              .pdf is added for you
            </span>
          </label>
          <Button
            type="button"
            className="h-11 px-4 text-base sm:mb-px"
            disabled={working || items.length === 0 || blocked}
            aria-busy={working}
            onClick={() => void build()}
          >
            <Download />
            {working
              ? `Building… ${Math.round(ratio * 100)}%`
              : "Download one PDF"}
          </Button>
        </div>
        <p className="mx-auto w-full max-w-5xl px-4 pb-3 text-sm text-[#1f4d3a]" aria-live="polite">
          {status}
        </p>
      </div>
    </div>
  );
}

