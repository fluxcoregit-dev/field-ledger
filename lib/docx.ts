import mammoth from "mammoth";

import { CombineError } from "@/lib/types";

export async function docxToHtml(bytes: Uint8Array): Promise<string> {
  const arrayBuffer = bytes.buffer.slice(
    bytes.byteOffset,
    bytes.byteOffset + bytes.byteLength,
  ) as ArrayBuffer;
  // Node's mammoth reads `buffer`. The browser build reads `arrayBuffer`.
  const input =
    typeof window === "undefined"
      ? { buffer: Buffer.from(bytes) }
      : { arrayBuffer };

  try {
    const result = await mammoth.convertToHtml(input, {
      includeDefaultStyleMap: true,
      convertImage: mammoth.images.dataUri,
    });
    return result.value;
  } catch {
    throw new CombineError(
      "Couldn't read this Word file. If it is an older .doc, save it as .docx and add that.",
    );
  }
}
