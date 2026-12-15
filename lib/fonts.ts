import type { Measurer, TextStyle } from "@/lib/types";

const LATIN =
  "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD";
const LATIN_EXT =
  "U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF";
const DEVANAGARI =
  "U+0900-097F,U+1CD0-1CF4,U+1CF7-1CF9,U+200C-200D,U+20A8,U+20B9,U+20F0,U+25CC,U+A830-A839,U+A8E0-A8FF,U+11B00-11B0A";

const FACES: {
  family: string;
  file: string;
  weight: "400" | "700";
  style: "normal" | "italic";
  range: string;
}[] = [
  { family: "Folio Serif", file: "noto-serif-latin-400-normal.woff2", weight: "400", style: "normal", range: LATIN },
  { family: "Folio Serif", file: "noto-serif-latin-ext-400-normal.woff2", weight: "400", style: "normal", range: LATIN_EXT },
  { family: "Folio Serif", file: "noto-serif-latin-700-normal.woff2", weight: "700", style: "normal", range: LATIN },
  { family: "Folio Serif", file: "noto-serif-latin-ext-700-normal.woff2", weight: "700", style: "normal", range: LATIN_EXT },
  { family: "Folio Serif", file: "noto-serif-latin-400-italic.woff2", weight: "400", style: "italic", range: LATIN },
  { family: "Folio Serif", file: "noto-serif-latin-ext-400-italic.woff2", weight: "400", style: "italic", range: LATIN_EXT },
  { family: "Folio Serif", file: "noto-serif-latin-700-italic.woff2", weight: "700", style: "italic", range: LATIN },
  { family: "Folio Devanagari", file: "noto-sans-devanagari-devanagari-400-normal.woff2", weight: "400", style: "normal", range: DEVANAGARI },
  { family: "Folio Devanagari", file: "noto-sans-devanagari-devanagari-700-normal.woff2", weight: "700", style: "normal", range: DEVANAGARI },
];

let loading: Promise<void> | null = null;

export function fontString(style: TextStyle): string {
  const italic = style.italic ? "italic" : "normal";
  return `${italic} ${style.weight} ${style.size}px "Folio Serif", "Folio Devanagari", "Nirmala UI", "Mangal", serif`;
}

export function loadFolioFonts(): Promise<void> {
  if (typeof document === "undefined") return Promise.resolve();
  if (!loading) {
    loading = Promise.all(
      FACES.map(async (face) => {
        try {
          const font = new FontFace(face.family, `url(/fonts/${face.file})`, {
            weight: face.weight,
            style: face.style,
            unicodeRange: face.range,
          });
          await font.load();
          document.fonts.add(font);
        } catch {
          // A missing face falls through to the next family or the system font.
        }
      }),
    ).then(() => undefined);
  }
  return loading;
}

export function canvasMeasurer(): Measurer {
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");
  if (!context) {
    return (text, style) => text.length * style.size * 0.5;
  }
  return (text, style) => {
    context.font = fontString(style);
    return context.measureText(text).width;
  };
}
