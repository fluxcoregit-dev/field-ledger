import { fontString } from "@/lib/fonts";
import type { LaidPage } from "@/lib/types";

export const RENDER_SCALE = 2;

export async function paintPage(
  page: LaidPage,
  images: Map<string, CanvasImageSource>,
): Promise<Uint8Array> {
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(page.width * RENDER_SCALE);
  canvas.height = Math.round(page.height * RENDER_SCALE);
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Couldn't draw a page.");
  context.scale(RENDER_SCALE, RENDER_SCALE);
  context.textBaseline = "top";

  for (const op of page.ops) {
    if (op.op === "fill") {
      context.fillStyle = op.color;
      context.fillRect(0, 0, page.width, page.height);
    } else if (op.op === "rect") {
      if (op.fill) {
        context.fillStyle = op.fill;
        context.fillRect(op.x, op.y, op.width, op.height);
      }
      if (op.stroke) {
        context.strokeStyle = op.stroke;
        context.lineWidth = op.lineWidth ?? 1;
        context.strokeRect(op.x, op.y, op.width, op.height);
      }
    } else if (op.op === "text") {
      context.fillStyle = op.color;
      context.font = fontString(op.style);
      context.fillText(op.text, op.x, op.y);
      if (op.style.underline && op.text.trim()) {
        const width = context.measureText(op.text).width;
        context.fillRect(op.x, op.y + op.style.size + 1, width, 1);
      }
    } else if (op.op === "image") {
      const image = images.get(op.src);
      if (!image) continue;
      context.drawImage(image, op.x, op.y, op.width, op.height);
    }
  }

  const blob = await new Promise<Blob | null>((resolve) => {
    canvas.toBlob((value) => resolve(value), "image/jpeg", 0.92);
  });
  if (!blob) throw new Error("Couldn't save a page.");
  return new Uint8Array(await blob.arrayBuffer());
}
