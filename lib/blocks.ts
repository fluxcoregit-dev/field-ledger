import type { Block, Piece, TextPiece } from "@/lib/types";

type Style = Pick<TextPiece, "bold" | "italic" | "underline">;

type RawRun = Style & { text: string };

const PLAIN: Style = { bold: false, italic: false, underline: false };

function isElement(node: Node): node is Element {
  return node.nodeType === node.ELEMENT_NODE;
}

function tagOf(element: Element): string {
  return element.tagName.toLowerCase();
}

export function hasText(pieces: Piece[]): boolean {
  return pieces.some(
    (piece) => piece.kind === "text" && piece.text.trim().length > 0,
  );
}

export function normalizeRuns(runs: RawRun[]): Piece[] {
  const pieces: Piece[] = [];
  let atLineStart = true;

  const pushText = (text: string, style: Style) => {
    if (!text) return;
    pieces.push({
      kind: "text",
      text,
      bold: style.bold,
      italic: style.italic,
      underline: style.underline,
    });
    atLineStart = false;
  };

  for (const run of runs) {
    if (run.text === "\n") {
      pieces.push({ kind: "break" });
      atLineStart = true;
      continue;
    }
    const style: Style = {
      bold: run.bold,
      italic: run.italic,
      underline: run.underline,
    };
    const parts = run.text.replace(/\u00a0/g, " ").split(/(\s+)/);
    for (const part of parts) {
      if (!part) continue;
      if (/^\s+$/.test(part)) {
        if (!atLineStart) pushText(" ", style);
        continue;
      }
      pushText(part, style);
    }
  }

  while (pieces.length > 0) {
    const last = pieces[pieces.length - 1];
    if (last.kind === "break" || (last.kind === "text" && last.text.trim() === "")) {
      pieces.pop();
      continue;
    }
    break;
  }

  return pieces;
}

function styleFor(tag: string, style: Style): Style {
  return {
    bold: style.bold || tag === "strong" || tag === "b" || tag === "th",
    italic: style.italic || tag === "em" || tag === "i",
    underline: style.underline || tag === "u",
  };
}

function collectInline(node: Node, style: Style, runs: RawRun[]) {
  if (node.nodeType === node.TEXT_NODE) {
    runs.push({ text: node.textContent ?? "", ...style });
    return;
  }
  if (!isElement(node)) return;
  const tag = tagOf(node);
  if (tag === "br") {
    runs.push({ text: "\n", ...style });
    return;
  }
  if (tag === "script" || tag === "style" || tag === "img") return;
  if (tag === "ul" || tag === "ol" || tag === "table") return;
  const next = styleFor(tag, style);
  if (tag === "p" || tag === "div") {
    const hasContent = runs.some((run) => run.text.trim().length > 0);
    if (hasContent) runs.push({ text: "\n", ...next });
  }
  for (const child of node.childNodes) collectInline(child, next, runs);
}

function paragraphBlocks(
  element: Element,
  kind: "paragraph" | "heading" | "quote",
  level?: 1 | 2 | 3,
): Block[] {
  const blocks: Block[] = [];
  let runs: RawRun[] = [];

  const flush = () => {
    const pieces = normalizeRuns(runs);
    runs = [];
    if (!hasText(pieces)) return;
    if (kind === "heading" && level) {
      blocks.push({ type: "heading", level, pieces });
    } else if (kind === "quote") {
      blocks.push({ type: "quote", pieces });
    } else {
      blocks.push({ type: "paragraph", pieces });
    }
  };

  const walk = (node: Node, style: Style) => {
    if (node.nodeType === node.TEXT_NODE) {
      runs.push({ text: node.textContent ?? "", ...style });
      return;
    }
    if (!isElement(node)) return;
    const tag = tagOf(node);
    if (tag === "img") {
      flush();
      const src = node.getAttribute("src");
      if (src) blocks.push({ type: "image", src });
      return;
    }
    if (tag === "br") {
      runs.push({ text: "\n", ...style });
      return;
    }
    const next = styleFor(tag, style);
    for (const child of node.childNodes) walk(child, next);
  };

  for (const node of element.childNodes) walk(node, PLAIN);
  flush();
  if (blocks.length === 0 && kind === "paragraph") {
    blocks.push({ type: "spacer", height: 10 });
  }
  return blocks;
}

function listBlocks(element: Element, ordered: boolean, depth: number): Block[] {
  const blocks: Block[] = [];
  let items: { depth: number; marker: string; pieces: Piece[] }[] = [];
  let number = 1;

  const flushItems = () => {
    if (items.length === 0) return;
    blocks.push({ type: "list", items });
    items = [];
  };

  for (const child of element.children) {
    if (tagOf(child) !== "li") continue;
    let runs: RawRun[] = [];
    const flushRuns = () => {
      const pieces = normalizeRuns(runs);
      runs = [];
      if (!hasText(pieces)) return;
      items.push({
        depth,
        marker: ordered ? `${number}.` : "•",
        pieces,
      });
      if (ordered) number += 1;
    };

    for (const node of child.childNodes) {
      if (isElement(node) && (tagOf(node) === "ul" || tagOf(node) === "ol")) {
        flushRuns();
        flushItems();
        blocks.push(...listBlocks(node, tagOf(node) === "ol", depth + 1));
        continue;
      }
      if (isElement(node) && tagOf(node) === "img") {
        flushRuns();
        flushItems();
        const src = node.getAttribute("src");
        if (src) blocks.push({ type: "image", src });
        continue;
      }
      collectInline(node, PLAIN, runs);
    }
    flushRuns();
  }

  flushItems();
  return blocks;
}

function tableBlock(element: Element): Block | null {
  const rows: Piece[][][] = [];
  let header = false;
  const rowElements: Element[] = [];

  const walkRows = (parent: Element) => {
    for (const child of parent.children) {
      const tag = tagOf(child);
      if (tag === "tr") rowElements.push(child);
      else if (tag === "thead" || tag === "tbody" || tag === "tfoot") {
        walkRows(child);
      }
    }
  };
  walkRows(element);

  for (const row of rowElements) {
    const cells: Piece[][] = [];
    for (const cell of row.children) {
      const tag = tagOf(cell);
      if (tag !== "td" && tag !== "th") continue;
      if (tag === "th") header = true;
      const runs: RawRun[] = [];
      collectInline(cell, tag === "th" ? { ...PLAIN, bold: true } : PLAIN, runs);
      cells.push(normalizeRuns(runs));
    }
    if (cells.length > 0) rows.push(cells);
  }

  if (rows.length === 0) return null;
  return { type: "table", header, rows };
}

function appendElement(element: Element, blocks: Block[]) {
  const tag = tagOf(element);
  if (tag === "h1" || tag === "h2" || tag === "h3" || tag === "h4") {
    const level = Math.min(Number(tag[1]), 3) as 1 | 2 | 3;
    blocks.push(...paragraphBlocks(element, "heading", level));
    return;
  }
  if (tag === "p") {
    blocks.push(...paragraphBlocks(element, "paragraph"));
    return;
  }
  if (tag === "blockquote") {
    blocks.push(...paragraphBlocks(element, "quote"));
    return;
  }
  if (tag === "ul" || tag === "ol") {
    blocks.push(...listBlocks(element, tag === "ol", 0));
    return;
  }
  if (tag === "table") {
    const table = tableBlock(element);
    if (table) blocks.push(table);
    return;
  }
  if (tag === "img") {
    const src = element.getAttribute("src");
    if (src) blocks.push({ type: "image", src });
    return;
  }
  if (
    tag === "div" ||
    tag === "section" ||
    tag === "article" ||
    tag === "body" ||
    tag === "main"
  ) {
    for (const child of element.childNodes) appendNode(child, blocks);
    return;
  }
  if (element.childNodes.length > 0) {
    blocks.push(...paragraphBlocks(element, "paragraph"));
  }
}

function appendNode(node: Node, blocks: Block[]) {
  if (isElement(node)) appendElement(node, blocks);
}

export function blocksFromHtml(html: string): Block[] {
  const document = new DOMParser().parseFromString(
    `<div id="folio-root">${html}</div>`,
    "text/html",
  );
  const root = document.getElementById("folio-root");
  const blocks: Block[] = [];
  if (!root) return blocks;
  for (const child of root.childNodes) appendNode(child, blocks);
  return blocks;
}

export function imageSources(blocks: Block[]): string[] {
  return blocks.flatMap((block) => (block.type === "image" ? [block.src] : []));
}
