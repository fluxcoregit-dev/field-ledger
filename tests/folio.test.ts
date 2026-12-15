import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { DOMParser } from "linkedom";
import { PDFDocument } from "pdf-lib";

import { blocksFromHtml, hasText } from "../lib/blocks";
import { docxToHtml } from "../lib/docx";
import { acceptFiles, pdfFileName, reorder } from "../lib/files";
import {
  CONTENT_BOTTOM,
  CONTENT_TOP,
  CONTENT_WIDTH,
  MARGIN_X,
  layoutBlocks,
  pageText,
  roughMeasure,
} from "../lib/layout";
import { appendPdf, createPdf, finishPdf } from "../lib/pdf";
import { appendixPdfBytes } from "../lib/sample";
import type { Block, Piece } from "../lib/types";

globalThis.DOMParser = DOMParser as unknown as typeof globalThis.DOMParser;

function text(value: string, bold = false): Piece {
  return {
    kind: "text",
    text: value,
    bold,
    italic: false,
    underline: false,
  };
}

test("accepts pictures, Word, and PDF, and explains the files it skips", () => {
  const result = acceptFiles(0, 0, [
    { name: "cover.JPG", type: "", size: 1200 },
    { name: "report.docx", type: "", size: 4000 },
    { name: "sources.pdf", type: "application/pdf", size: 800 },
    { name: "old-notes.doc", type: "", size: 500 },
    { name: "phone.heic", type: "image/heic", size: 500 },
    { name: "slides.pptx", type: "", size: 500 },
    { name: "empty.png", type: "image/png", size: 0 },
  ]);
  assert.deepEqual(result.accepted, [0, 1, 2]);
  assert.match(result.rejections[0], /\.docx/);
  assert.match(result.rejections[1], /HEIC/);
  assert.match(result.rejections[2], /isn't a picture/);
  assert.match(result.rejections[3], /empty/);
});

test("accepts PDFs over 80 MB and keeps a limit on pictures and the whole set", () => {
  const eightyMb = 80 * 1024 * 1024;
  const result = acceptFiles(0, 0, [
    { name: "scan-a.pdf", type: "application/pdf", size: eightyMb },
    { name: "scan-b.pdf", type: "application/pdf", size: eightyMb },
    { name: "photo.png", type: "image/png", size: 50 * 1024 * 1024 },
    { name: "huge.pdf", type: "application/pdf", size: 401 * 1024 * 1024 },
  ]);
  assert.deepEqual(result.accepted, [0, 1]);
  assert.match(result.rejections[0], /40 MB/);
  assert.match(result.rejections[1], /400 MB/);

  const tooMuch = acceptFiles(1, 900 * 1024 * 1024, [
    { name: "scan-c.pdf", type: "application/pdf", size: 200 * 1024 * 1024 },
  ]);
  assert.deepEqual(tooMuch.accepted, []);
  assert.match(tooMuch.rejections[0], /1 GB/);
});

test("names the downloaded PDF safely", () => {
  assert.equal(pdfFileName("  My project "), "My project.pdf");
  assert.equal(pdfFileName("report.pdf"), "report.pdf");
  assert.equal(pdfFileName("   "), "project-submission.pdf");
  const named = pdfFileName('../secret?"<>|.pdf');
  assert.equal(named.endsWith(".pdf"), true);
  assert.equal(/[\\/:*?"<>|]/.test(named), false);
});

test("moves a file without losing the others", () => {
  assert.deepEqual(reorder(["cover", "report", "sources"], 2, 0), [
    "sources",
    "cover",
    "report",
  ]);
});

test("keeps PDF page order", async () => {
  const first = await PDFDocument.create();
  first.addPage([200, 200]);
  const second = await PDFDocument.create();
  second.addPage([300, 400]);
  const binder = await createPdf();
  await appendPdf(binder, await first.save());
  await appendPdf(binder, await second.save());
  const saved = await PDFDocument.load(await binder.save());
  assert.equal(saved.getPageCount(), 2);
  assert.equal(saved.getPage(0).getWidth(), 200);
  assert.equal(saved.getPage(1).getWidth(), 300);
});

test("saves the merged PDF with every page", async () => {
  const source = await PDFDocument.create();
  source.addPage([200, 100]);
  source.addPage([180, 90]);
  const binder = await createPdf();
  const seen: number[] = [];
  const added = await appendPdf(binder, await source.save(), {
    onPages: (done) => seen.push(done),
  });
  assert.equal(added, 2);
  assert.deepEqual(seen, [0, 2]);
  const saved = await finishPdf(binder, "Project.pdf");
  const reloaded = await PDFDocument.load(saved);
  assert.equal(reloaded.getPageCount(), 2);
  assert.equal(reloaded.getTitle(), "Project");
});

test("sample sources PDF is one page", async () => {
  const bytes = await appendixPdfBytes();
  const pdf = await PDFDocument.load(bytes);
  assert.equal(pdf.getPageCount(), 1);
});

test("reads the sample Word file into headings, a list, a table, and a picture", async () => {
  const bytes = new Uint8Array(
    await readFile(new URL("../public/samples/notes.docx", import.meta.url)),
  );
  const html = await docxToHtml(bytes);
  const blocks = blocksFromHtml(html);
  const headings = blocks.filter((block) => block.type === "heading");
  assert.ok(headings.length >= 1, html);
  assert.match(pageTextFromBlocks(blocks), /The water cycle/);
  assert.match(pageTextFromBlocks(blocks), /evaporates/);
  assert.match(pageTextFromBlocks(blocks), /puddle was smaller/);
  assert.match(pageTextFromBlocks(blocks), /जल चक्र/);
  assert.match(pageTextFromBlocks(blocks), /Sun heats the water/);
  assert.ok(blocks.some((block) => block.type === "list"), html);
  assert.ok(blocks.some((block) => block.type === "table"), html);
  assert.ok(blocks.some((block) => block.type === "image"), html);
  assert.equal(hasText([]), false);
});

test("lays a long write-up onto more than one page and keeps the next heading with its paragraph", () => {
  const words = Array.from({ length: 800 }, () => "word").join(" ");
  const blocks: Block[] = [
    { type: "paragraph", pieces: [text(words)] },
    { type: "heading", level: 1, pieces: [text("Conclusion")] },
    { type: "paragraph", pieces: [text("Done")] },
  ];
  const pages = layoutBlocks(blocks, roughMeasure);
  assert.ok(pages.length >= 2);
  const conclusionPage = pages.find((page) => pageText(page).includes("Conclusion"));
  assert.ok(conclusionPage);
  assert.match(pageText(conclusionPage), /Done/);
  assert.equal(pageText(pages[0]).includes("Conclusion"), false);
  for (const page of pages) {
    for (const op of page.ops) {
      if (op.op !== "text") continue;
      assert.ok(op.y >= CONTENT_TOP - 1);
      assert.ok(op.y < CONTENT_BOTTOM);
      assert.ok(op.x <= MARGIN_X + CONTENT_WIDTH + 1);
    }
  }
});

test("keeps bold text and scales a wide picture down to the page", () => {
  const blocks: Block[] = [
    {
      type: "paragraph",
      pieces: [text("The water "), text("evaporates", true), text(".")],
    },
    { type: "image", src: "diagram" },
  ];
  const pages = layoutBlocks(
    blocks,
    roughMeasure,
    new Map([["diagram", { width: 2000, height: 1000 }]]),
  );
  const textOps = pages.flatMap((page) => page.ops).filter((op) => op.op === "text");
  const bold = textOps.find((op) => op.op === "text" && op.text === "evaporates");
  assert.ok(bold && bold.op === "text");
  assert.equal(bold.style.weight, 700);
  const image = pages
    .flatMap((page) => page.ops)
    .find((op) => op.op === "image");
  assert.ok(image && image.op === "image");
  assert.ok(image.width <= CONTENT_WIDTH + 0.1);
  assert.ok(image.width < 2000);
});

function pageTextFromBlocks(blocks: Block[]): string {
  return pageText({
    width: 1,
    height: 1,
    ops: layoutBlocks(blocks, roughMeasure).flatMap((page) => page.ops),
  });
}
