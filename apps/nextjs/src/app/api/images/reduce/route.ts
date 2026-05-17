import { NextResponse } from "next/server";

import { processUploadImage } from "~/lib/processUploadImage";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const file = formData.get("file");
    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "Missing file field 'file'." },
        { status: 400 },
      );
    }

    const arrayBuffer = await file.arrayBuffer();
    const inputBuffer = Buffer.from(arrayBuffer);

    const processed = await processUploadImage(inputBuffer, {
      targetBytes: 500 * 1024,
    });

    return new NextResponse(new Uint8Array(processed.processedBuffer), {
      status: 200,
      headers: {
        "Content-Type": processed.contentType,
        "X-Image-Bytes": String(processed.bytes),
        "X-Image-Width": String(processed.width),
        "X-Image-Height": String(processed.height),
      },
    });
  } catch (err) {
    console.error("Image reduce failed:", err);
    return NextResponse.json(
      { error: "Failed to reduce image." },
      { status: 500 },
    );
  }
}
