import { TRPCError } from "@trpc/server";
import sharp from "sharp";

/**
 * Validates a cover image file.
 * Checks file size (max 10MB) and aspect ratio (1:1).
 *
 * @param file - The image file to validate (File object or Buffer)
 * @param maxSizeBytes - Maximum file size in bytes (default: 10MB)
 * @throws TRPCError with BAD_REQUEST if validation fails
 */
export async function validateCoverImage(
  file: File | Buffer,
  maxSizeBytes: number = 10 * 1024 * 1024, // 10MB default
): Promise<void> {
  // Get buffer from File or use Buffer directly
  const fileBuffer =
    file instanceof File ? Buffer.from(await file.arrayBuffer()) : file;

  // Check file size
  if (fileBuffer.length > maxSizeBytes) {
    throw new TRPCError({
      code: "BAD_REQUEST",
      message: `Cover image must be <= ${maxSizeBytes / (1024 * 1024)}MB`,
    });
  }

  // Check aspect ratio using sharp
  try {
    const metadata = await sharp(fileBuffer).metadata();
    const width = metadata.width;
    const height = metadata.height;

    if (!width || !height) {
      throw new TRPCError({
        code: "BAD_REQUEST",
        message: "Unable to read image dimensions",
      });
    }

    // Check if aspect ratio is 1:1 (square)
    // Allow small tolerance for floating point precision
    const aspectRatio = width / height;
    const tolerance = 0.01; // 1% tolerance

    if (Math.abs(aspectRatio - 1) > tolerance) {
      throw new TRPCError({
        code: "BAD_REQUEST",
        message: `Cover image must be 1:1 aspect ratio (square). Got ${width}x${height} (${aspectRatio.toFixed(2)}:1)`,
      });
    }
  } catch (error) {
    // Re-throw TRPCError as-is
    if (error instanceof TRPCError) {
      throw error;
    }

    // Wrap other errors
    throw new TRPCError({
      code: "BAD_REQUEST",
      message: `Invalid image file: ${error instanceof Error ? error.message : "Unknown error"}`,
    });
  }
}
