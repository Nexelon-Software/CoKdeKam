import crypto from "crypto";

/**
 * Verifies the RevenueCat webhook signature.
 *
 * RevenueCat signs webhook payloads using HMAC-SHA256 with the webhook secret.
 * This function verifies that the webhook request is authentic and hasn't been tampered with.
 *
 * @param payload - The raw request body as a string
 * @param signature - The X-RevenueCat-Signature header value
 * @param secret - The RevenueCat webhook secret from environment variables
 * @returns true if signature is valid, false otherwise
 */
export function verifyRevenueCatWebhookSignature(
  payload: string,
  signature: string | null,
  secret: string,
): boolean {
  if (!signature) {
    return false;
  }

  if (!secret) {
    console.error("RevenueCat webhook secret is not configured");
    return false;
  }

  try {
    // Calculate expected signature using HMAC-SHA256
    const expectedSignature = crypto
      .createHmac("sha256", secret)
      .update(payload)
      .digest("hex");

    // RevenueCat sends the signature in the format: "sha256=<hex>"
    // Extract the hex part after "sha256="
    const signatureHex = signature.replace(/^sha256=/, "");

    // Use constant-time comparison to prevent timing attacks
    return crypto.timingSafeEqual(
      Buffer.from(expectedSignature, "hex"),
      Buffer.from(signatureHex, "hex"),
    );
  } catch (error) {
    console.error("Error verifying webhook signature:", error);
    return false;
  }
}
