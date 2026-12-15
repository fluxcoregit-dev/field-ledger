export type TextStyle = {
  size: number;
  weight: 400 | 700;
  italic: boolean;
  underline: boolean;
};

export type Measurer = (text: string, style: TextStyle) => number;

export type InlineStyle = {
  bold: boolean;
  italic: boolean;
  underline: boolean;
};

export type TextPiece = InlineStyle & {
  kind: "text";
  text: string;
};

export type Piece = TextPiece | { kind: "break" };

export type Block =
  | { type: "heading"; level: 1 | 2 | 3; pieces: Piece[] }
  | { type: "paragraph"; pieces: Piece[] }
  | { type: "quote"; pieces: Piece[] }
  | {
      type: "list";
      items: { depth: number; marker: string; pieces: Piece[] }[];
    }
  | { type: "table"; header: boolean; rows: Piece[][][] }
  | { type: "image"; src: string }
  | { type: "spacer"; height: number };

export type DrawOp =
  | { op: "fill"; color: string }
  | {
      op: "text";
      x: number;
      y: number;
      text: string;
      style: TextStyle;
      color: string;
    }
  | {
      op: "rect";
      x: number;
      y: number;
      width: number;
      height: number;
      fill?: string;
      stroke?: string;
      lineWidth?: number;
    }
  | {
      op: "image";
      x: number;
      y: number;
      width: number;
      height: number;
      src: string;
    };

export type LaidPage = {
  width: number;
  height: number;
  ops: DrawOp[];
};

export class CombineError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "CombineError";
  }
}
