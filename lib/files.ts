export const MAX_FILES = 40;
export const MAX_FILE_BYTES = 40 * 1024 * 1024;
export const MAX_TOTAL_BYTES = 150 * 1024 * 1024;

export type FileKind = "pdf" | "docx" | "image";

export type Classified =
  | { ok: true; kind: FileKind }
  | { ok: false; reason: string };

const IMAGE_EXTENSIONS = new Set([
  "png",
  "jpg",
  "jpeg",
  "webp",
  "gif",
  "bmp",
  "tif",
  "tiff",
  "svg",
]);

function extension(name: string): string {
  const dot = name.lastIndexOf(".");
  return dot === -1 ? "" : name.slice(dot + 1).toLowerCase();
}

export function classify(name: string, type: string): Classified {
  const ext = extension(name);
  const mime = type.toLowerCase();

  if (ext === "pdf" || mime === "application/pdf") {
    return { ok: true, kind: "pdf" };
  }

  if (
    ext === "docx" ||
    mime ===
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
  ) {
    return { ok: true, kind: "docx" };
  }

  if (ext === "doc" || mime === "application/msword") {
    return {
      ok: false,
      reason: `"${name}" is an older Word file. Open it in Word, choose Save As, and pick Word Document (*.docx).`,
    };
  }

  if (
    ext === "heic" ||
    ext === "heif" ||
    mime === "image/heic" ||
    mime === "image/heif"
  ) {
    return {
      ok: false,
      reason: `"${name}" is a HEIC photo. Export it as a JPG, then add that.`,
    };
  }

  if (mime.startsWith("image/") || IMAGE_EXTENSIONS.has(ext)) {
    return { ok: true, kind: "image" };
  }

  return {
    ok: false,
    reason: `"${name}" isn't a picture, PDF, or Word document. Export it as a PDF and add that.`,
  };
}

export type IncomingFile = {
  name: string;
  type: string;
  size: number;
};

export function acceptFiles(
  currentCount: number,
  currentBytes: number,
  incoming: IncomingFile[],
): { accepted: number[]; rejections: string[] } {
  const accepted: number[] = [];
  const rejections: string[] = [];
  let count = currentCount;
  let bytes = currentBytes;

  for (let index = 0; index < incoming.length; index += 1) {
    const file = incoming[index];
    if (file.size <= 0) {
      rejections.push(`"${file.name}" is empty.`);
      continue;
    }
    if (count >= MAX_FILES) {
      rejections.push(
        `Folio can take ${MAX_FILES} files at a time. "${file.name}" was left out.`,
      );
      continue;
    }
    if (file.size > MAX_FILE_BYTES) {
      rejections.push(
        `"${file.name}" is over 40 MB. Export a smaller copy, then add it again.`,
      );
      continue;
    }
    if (bytes + file.size > MAX_TOTAL_BYTES) {
      rejections.push(
        `Adding "${file.name}" would pass 150 MB. Remove a large file first.`,
      );
      continue;
    }
    const kind = classify(file.name, file.type);
    if (!kind.ok) {
      rejections.push(kind.reason);
      continue;
    }
    accepted.push(index);
    count += 1;
    bytes += file.size;
  }

  return { accepted, rejections };
}

export function reorder<T>(items: T[], from: number, to: number): T[] {
  if (
    from === to ||
    from < 0 ||
    to < 0 ||
    from >= items.length ||
    to >= items.length
  ) {
    return items;
  }
  const next = items.slice();
  const [item] = next.splice(from, 1);
  next.splice(to, 0, item);
  return next;
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) {
    const value = bytes / 1024;
    return `${value < 10 ? value.toFixed(1) : Math.round(value)} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function pdfFileName(input: string): string {
  const cleaned = input
    .replace(/[\\/:*?"<>|]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 80);
  const base = cleaned
    .replace(/\.pdf$/i, "")
    .replace(/^\.+/, "")
    .trim();
  return `${base || "project-submission"}.pdf`;
}

export function kindLabel(kind: FileKind): string {
  if (kind === "pdf") return "PDF";
  if (kind === "docx") return "Word";
  return "Picture";
}
