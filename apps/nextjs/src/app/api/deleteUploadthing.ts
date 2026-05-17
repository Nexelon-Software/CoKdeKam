"use server";

import { UTApi } from "uploadthing/server";

const utapi = new UTApi();

export async function deleteUploadThingFile(key: string) {
  if (!key) return;
  try {
    await utapi.deleteFiles(key);
    console.log(`UploadThing: Deleted file with key: ${key}`);
  } catch (error) {
    console.error("Failed to delete file:", error);
  }
}
