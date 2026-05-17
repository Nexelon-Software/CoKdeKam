import { UTApi } from "uploadthing/server";

const utapi = new UTApi();

export async function deleteUploadThingFiles(
  keys: (string | null | undefined)[],
) {
  const uniqueKeys = Array.from(
    new Set(keys.map((k) => k?.trim()).filter((k): k is string => !!k)),
  );

  if (uniqueKeys.length === 0) return;

  const res = await utapi.deleteFiles(uniqueKeys);

  // uploadthing returns `{ success: boolean }` (and may throw on transport errors).
  if (!res.success) {
    throw new Error("UploadThing deleteFiles returned success=false");
  }
}
