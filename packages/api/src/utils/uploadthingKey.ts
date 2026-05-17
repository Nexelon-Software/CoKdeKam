function isAllowedUploadThingHost(hostname: string): boolean {
  // UploadThing serves files from multiple domains, often with random subdomains.
  // Examples:
  // - https://utfs.io/f/<key>
  // - https://<rand>.ufs.sh/f/<key>
  return (
    hostname === "utfs.io" ||
    hostname.endsWith(".utfs.io") ||
    hostname === "ufs.sh" ||
    hostname.endsWith(".ufs.sh")
  );
}

export function parseUploadThingKeyFromUrl(url: string): string | null {
  if (!url) return null;

  try {
    const u = new URL(url);
    if (!isAllowedUploadThingHost(u.hostname)) return null;

    const segments = u.pathname.split("/").filter(Boolean);

    // Common pattern: /f/<key>(/optional/extra)
    // Prefer the segment after "f" when present.
    const fIdx = segments.indexOf("f");
    if (fIdx !== -1) {
      const candidate = segments[fIdx + 1];
      if (candidate && candidate.length > 0) return candidate;
    }

    // Fallback: last path segment (works for simple /<key> URLs).
    const last = segments.at(-1);
    return last && last.length > 0 ? last : null;
  } catch {
    return null;
  }
}
