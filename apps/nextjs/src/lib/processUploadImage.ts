import "server-only";

import sharp from "sharp";

export interface ProcessUploadImageResult {
  processedBuffer: Buffer;
  contentType: string;
  bytes: number;
  width: number;
  height: number;
}

export interface ProcessUploadImageOptions {
  targetBytes?: number;
  initialMaxSidePx?: number;
  minSidePx?: number;
}

type OutputFormat = "jpeg" | "webp" | "avif";

function pickOutputFormat(inputFormat: string | undefined): OutputFormat {
  // PNG is allowed, but we prefer a more size-efficient output.
  if (inputFormat === "png") return "webp";
  if (inputFormat === "webp") return "webp";
  if (inputFormat === "avif") return "avif";
  // Default to jpeg for jpeg/jpg and anything else sharp can decode.
  return "jpeg";
}

function contentTypeFor(format: OutputFormat): string {
  switch (format) {
    case "webp":
      return "image/webp";
    case "avif":
      return "image/avif";
    case "jpeg":
    default:
      return "image/jpeg";
  }
}

function clampInt(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, Math.round(v)));
}

export async function processUploadImage(
  inputBuffer: Buffer,
  opts: ProcessUploadImageOptions = {},
): Promise<ProcessUploadImageResult> {
  const targetBytes = opts.targetBytes ?? 500 * 1024;
  const initialMaxSidePx = opts.initialMaxSidePx ?? 1920;
  const minSidePx = opts.minSidePx ?? 640;

  // Decode once to validate it is an image and to read metadata.
  const base = sharp(inputBuffer, { failOn: "error" }).rotate();
  const meta = await base.metadata();

  const inputWidth = meta.width;
  const inputHeight = meta.height;
  if (!inputWidth || !inputHeight || inputWidth <= 0 || inputHeight <= 0) {
    throw new Error("Invalid image (missing dimensions)");
  }

  const outputFormat = pickOutputFormat(meta.format);

  // Dimension loop: progressively shrink until we can compress under targetBytes.
  let maxSide = Math.min(initialMaxSidePx, Math.max(inputWidth, inputHeight));
  while (maxSide >= minSidePx) {
    const scale = maxSide / Math.max(inputWidth, inputHeight);
    const outW = clampInt(inputWidth * scale, 1, inputWidth);
    const outH = clampInt(inputHeight * scale, 1, inputHeight);

    // Quality loop: progressively reduce quality at a fixed size.
    for (let quality = 80; quality >= 40; quality -= 5) {
      const pipeline = sharp(inputBuffer, { failOn: "error" }).rotate().resize({
        width: outW,
        height: outH,
        fit: "inside",
        withoutEnlargement: true,
      });

      if (outputFormat === "webp") {
        pipeline.webp({ quality, effort: 4 });
      } else if (outputFormat === "avif") {
        pipeline.avif({ quality, effort: 4 });
      } else {
        pipeline.jpeg({
          quality,
          mozjpeg: true,
          chromaSubsampling: "4:2:0",
        });
      }

      const { data, info } = await pipeline.toBuffer({
        resolveWithObject: true,
      });
      if (data.byteLength <= targetBytes) {
        return {
          processedBuffer: data,
          contentType: contentTypeFor(outputFormat),
          bytes: data.byteLength,
          width: info.width,
          height: info.height,
        };
      }
    }

    maxSide = Math.floor(maxSide * 0.85);
  }

  throw new Error("Unable to downscale image under target size");
}
