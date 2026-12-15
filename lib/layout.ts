import type {
  Block,
  DrawOp,
  InlineStyle,
  LaidPage,
  Measurer,
  Piece,
  TextStyle,
} from "@/lib/types";

export const PAGE_WIDTH = 794;
export const PAGE_HEIGHT = 1123;
export const MARGIN_X = 68;
export const MARGIN_TOP = 72;
export const MARGIN_BOTTOM = 68;
export const CONTENT_WIDTH = PAGE_WIDTH - MARGIN_X * 2;
export const CONTENT_TOP = MARGIN_TOP;
export const CONTENT_BOTTOM = PAGE_HEIGHT - MARGIN_BOTTOM;
export const CONTENT_HEIGHT = CONTENT_BOTTOM - CONTENT_TOP;

export const INK = "#1c1916";
export const MUTED = "#5e574e";
export const RULE = "#d4cbbd";
export const PAPER = "#ffffff";
export const HEADER_WASH = "#f3eee4";
export const QUOTE = "#1f4d3a";

const BODY: TextStyle = {
  size: 16,
  weight: 400,
  italic: false,
  underline: false,
};

type Segment = {
  text: string;
  style: TextStyle;
  width: number;
};

type Line = {
  segments: Segment[];
  height: number;
  indent: number;
  quote: boolean;
  marker?: { text: string; offset: number; style: TextStyle };
};

type Atom = {
  height: number;
  keepWithNext?: boolean;
  discardAtEdge?: boolean;
  place: (y: number) => DrawOp[];
};

type ImageSize = { width: number; height: number };

export function roughMeasure(text: string, style: TextStyle): number {
  return text.length * style.size * 0.5;
}

export function fitInside(
  boxWidth: number,
  boxHeight: number,
  itemWidth: number,
  itemHeight: number,
  allowUpscale: boolean,
): { width: number; height: number } {
  if (itemWidth <= 0 || itemHeight <= 0) return { width: 0, height: 0 };
  const scale = Math.min(
    boxWidth / itemWidth,
    boxHeight / itemHeight,
    allowUpscale ? Number.POSITIVE_INFINITY : 1,
  );
  return { width: itemWidth * scale, height: itemHeight * scale };
}

function lineHeight(size: number): number {
  return Math.ceil(size * 1.45);
}

function paintStyle(base: TextStyle, inline: InlineStyle): TextStyle {
  return {
    size: base.size,
    weight: inline.bold || base.weight === 700 ? 700 : 400,
    italic: inline.italic || base.italic,
    underline: inline.underline,
  };
}

function graphemes(text: string): string[] {
  if (typeof Intl !== "undefined" && "Segmenter" in Intl) {
    return Array.from(
      new Intl.Segmenter(undefined, { granularity: "grapheme" }).segment(text),
      (part) => part.segment,
    );
  }
  return Array.from(text);
}

function wrapPieces(
  pieces: Piece[],
  maxWidth: number,
  base: TextStyle,
  measure: Measurer,
  indent: number,
  quote: boolean,
): Line[] {
  const usable = Math.max(40, maxWidth - indent);
  const height = lineHeight(base.size);
  const lines: Line[] = [];
  let segments: Segment[] = [];
  let width = 0;

  const flush = (forceBlank: boolean) => {
    if (segments.length === 0 && !forceBlank) return;
    lines.push({ segments, height, indent, quote });
    segments = [];
    width = 0;
  };

  for (const piece of pieces) {
    if (piece.kind === "break") {
      flush(true);
      continue;
    }
    const style = paintStyle(base, piece);
    const parts = piece.text.split(/(\s+)/).filter(Boolean);
    for (const part of parts) {
      const isSpace = /^\s+$/.test(part);
      if (isSpace) {
        if (width === 0) continue;
        const spaceWidth = measure(part, style);
        segments.push({ text: part, style, width: spaceWidth });
        width += spaceWidth;
        continue;
      }
      const partWidth = measure(part, style);
      if (width > 0 && width + partWidth > usable) flush(false);
      if (partWidth <= usable || width > 0 && partWidth <= usable) {
        if (width + partWidth > usable && width > 0) flush(false);
      }
      if (measure(part, style) > usable) {
        for (const glyph of graphemes(part)) {
          const glyphWidth = measure(glyph, style);
          if (width > 0 && width + glyphWidth > usable) flush(false);
          segments.push({ text: glyph, style, width: glyphWidth });
          width += glyphWidth;
        }
        continue;
      }
      const drawn = measure(part, style);
      segments.push({ text: part, style, width: drawn });
      width += drawn;
    }
  }
  flush(false);
  return lines;
}

function placeLine(line: Line, y: number): DrawOp[] {
  const ops: DrawOp[] = [];
  if (line.quote) {
    ops.push({
      op: "rect",
      x: MARGIN_X,
      y,
      width: 3,
      height: line.height,
      fill: QUOTE,
    });
  }
  if (line.marker) {
    ops.push({
      op: "text",
      x: MARGIN_X + line.marker.offset,
      y,
      text: line.marker.text,
      style: line.marker.style,
      color: INK,
    });
  }
  let x = MARGIN_X + line.indent;
  for (const segment of line.segments) {
    ops.push({
      op: "text",
      x,
      y,
      text: segment.text,
      style: segment.style,
      color: INK,
    });
    x += segment.width;
  }
  return ops;
}

function lineAtoms(lines: Line[], keepWithNext: boolean): Atom[] {
  return lines.map((line, index) => ({
    height: line.height,
    keepWithNext: keepWithNext && index === lines.length - 1 ? true : keepWithNext,
    place: (y: number) => placeLine(line, y),
  }));
}

function gap(height: number, keepWithNext = false): Atom {
  return {
    height,
    keepWithNext,
    discardAtEdge: true,
    place: () => [],
  };
}

function blockAtoms(
  block: Block,
  measure: Measurer,
  images: Map<string, ImageSize>,
): Atom[] {
  if (block.type === "spacer") return [gap(block.height)];

  if (block.type === "heading") {
    const size = block.level === 1 ? 30 : block.level === 2 ? 22 : 18;
    const base: TextStyle = { ...BODY, size, weight: 700 };
    const lines = wrapPieces(
      block.pieces,
      CONTENT_WIDTH,
      base,
      measure,
      0,
      false,
    );
    const atoms = lineAtoms(lines, true);
    atoms.push(gap(8, true));
    if (atoms.length > 1) atoms.unshift(gap(16));
    return atoms;
  }

  if (block.type === "paragraph" || block.type === "quote") {
    const base: TextStyle = {
      ...BODY,
      italic: block.type === "quote",
    };
    const indent = block.type === "quote" ? 18 : 0;
    const lines = wrapPieces(
      block.pieces,
      CONTENT_WIDTH,
      base,
      measure,
      indent,
      block.type === "quote",
    );
    return [...lineAtoms(lines, false), gap(12)];
  }

  if (block.type === "list") {
    const atoms: Atom[] = [];
    for (const item of block.items) {
      const markerStyle: TextStyle = { ...BODY };
      const markerWidth = measure(item.marker, markerStyle);
      const offset = item.depth * 22;
      const indent = offset + markerWidth + 8;
      const lines = wrapPieces(
        item.pieces,
        CONTENT_WIDTH,
        BODY,
        measure,
        indent,
        false,
      );
      if (lines[0]) {
        lines[0].marker = {
          text: item.marker,
          offset,
          style: markerStyle,
        };
      }
      atoms.push(...lineAtoms(lines, false));
      atoms.push(gap(6));
    }
    atoms.push(gap(8));
    return atoms;
  }

  if (block.type === "image") {
    const size = images.get(block.src) ?? { width: 320, height: 240 };
    const fitted = fitInside(
      CONTENT_WIDTH,
      CONTENT_HEIGHT,
      size.width,
      size.height,
      false,
    );
    if (fitted.width < 1 || fitted.height < 1) return [];
    return [
      gap(8),
      {
        height: fitted.height,
        place: (y: number) => [
          {
            op: "image",
            x: MARGIN_X,
            y,
            width: fitted.width,
            height: fitted.height,
            src: block.src,
          },
        ],
      },
      gap(12),
    ];
  }

  const columns = Math.max(1, ...block.rows.map((row) => row.length));
  const columnWidth = CONTENT_WIDTH / columns;
  const padding = 8;
  const inner = Math.max(24, columnWidth - padding * 2);
  const cellBase: TextStyle = { ...BODY, size: 13 };
  const atoms: Atom[] = [gap(8)];

  block.rows.forEach((row, rowIndex) => {
    const headerRow = block.header && rowIndex === 0;
    const cellLines = Array.from({ length: columns }, (_, column) => {
      const pieces = row[column] ?? [];
      const styled = headerRow
        ? pieces.map((piece) =>
            piece.kind === "text" ? { ...piece, bold: true } : piece,
          )
        : pieces;
      return wrapPieces(styled, inner, cellBase, measure, 0, false);
    });
    const textHeight = Math.max(
      lineHeight(cellBase.size),
      ...cellLines.map((lines) =>
        lines.reduce((sum, line) => sum + line.height, 0),
      ),
    );
    const rowHeight = textHeight + padding * 2;
    atoms.push({
      height: rowHeight,
      place: (y: number) => {
        const ops: DrawOp[] = [
          {
            op: "rect",
            x: MARGIN_X,
            y,
            width: CONTENT_WIDTH,
            height: rowHeight,
            fill: headerRow ? HEADER_WASH : PAPER,
            stroke: RULE,
            lineWidth: 1,
          },
        ];
        for (let column = 1; column < columns; column += 1) {
          ops.push({
            op: "rect",
            x: MARGIN_X + column * columnWidth,
            y,
            width: 1,
            height: rowHeight,
            fill: RULE,
          });
        }
        cellLines.forEach((lines, column) => {
          let lineY = y + padding;
          for (const line of lines) {
            let x = MARGIN_X + column * columnWidth + padding;
            for (const segment of line.segments) {
              ops.push({
                op: "text",
                x,
                y: lineY,
                text: segment.text,
                style: segment.style,
                color: INK,
              });
              x += segment.width;
            }
            lineY += line.height;
          }
        });
        return ops;
      },
    });
  });
  atoms.push(gap(12));
  return atoms;
}

function pack(atoms: Atom[]): LaidPage[] {
  const pages: LaidPage[] = [];
  let ops: DrawOp[] = [{ op: "fill", color: PAPER }];
  let y = CONTENT_TOP;

  const commit = () => {
    if (ops.length > 1) pages.push({ width: PAGE_WIDTH, height: PAGE_HEIGHT, ops });
    ops = [{ op: "fill", color: PAPER }];
    y = CONTENT_TOP;
  };

  for (let index = 0; index < atoms.length; index += 1) {
    const atom = atoms[index];
    if (atom.discardAtEdge && ops.length === 1) continue;

    let needed = atom.height;
    if (atom.keepWithNext) {
      let cursor = index;
      needed = 0;
      while (cursor < atoms.length && atoms[cursor].keepWithNext) {
        needed += atoms[cursor].height;
        cursor += 1;
      }
      if (cursor < atoms.length) needed += atoms[cursor].height;
    }

    const room = CONTENT_BOTTOM - y;
    const groupFitsOnEmptyPage = needed <= CONTENT_HEIGHT;
    if (
      y > CONTENT_TOP &&
      ((atom.keepWithNext && groupFitsOnEmptyPage && needed > room) ||
        atom.height > room)
    ) {
      commit();
      if (atom.discardAtEdge) continue;
    }

    ops.push(...atom.place(y));
    y += atom.height;
  }

  if (ops.length > 1) pages.push({ width: PAGE_WIDTH, height: PAGE_HEIGHT, ops });
  return pages;
}

export function layoutBlocks(
  blocks: Block[],
  measure: Measurer,
  images: Map<string, ImageSize> = new Map(),
): LaidPage[] {
  const atoms = blocks.flatMap((block) => blockAtoms(block, measure, images));
  return pack(atoms);
}

export function layoutPhotoPage(
  src: string,
  pixelWidth: number,
  pixelHeight: number,
  label: string | undefined,
  measure: Measurer,
): LaidPage {
  const labelStyle: TextStyle = { ...BODY, size: 12 };
  let caption = label?.trim() ?? "";
  if (caption) {
    while (caption.length > 1 && measure(caption, labelStyle) > CONTENT_WIDTH) {
      caption = `${caption.slice(0, -2).trimEnd()}…`;
    }
  }
  const labelHeight = caption ? 28 : 0;
  const fitted = fitInside(
    CONTENT_WIDTH,
    CONTENT_HEIGHT - labelHeight,
    pixelWidth,
    pixelHeight,
    true,
  );
  const x = MARGIN_X + (CONTENT_WIDTH - fitted.width) / 2;
  const y = CONTENT_TOP + (CONTENT_HEIGHT - labelHeight - fitted.height) / 2;
  const ops: DrawOp[] = [
    { op: "fill", color: PAPER },
    {
      op: "image",
      src,
      x,
      y,
      width: fitted.width,
      height: fitted.height,
    },
  ];
  if (caption) {
    ops.push({
      op: "text",
      x: MARGIN_X,
      y: PAGE_HEIGHT - MARGIN_BOTTOM + 6,
      text: caption,
      style: labelStyle,
      color: MUTED,
    });
  }
  return { width: PAGE_WIDTH, height: PAGE_HEIGHT, ops };
}

export function pageText(page: LaidPage): string {
  return page.ops
    .flatMap((op) => (op.op === "text" ? [op.text] : []))
    .join("");
}
