import { Resend } from "resend";

import type { AuthEmailChannel } from "../logging/logAuthEmailEvent";
import { env } from "../../env";
import {
  logAuthEmailEvent,
  recipientDomainFromEmail,
} from "../logging/logAuthEmailEvent";

export interface SendVerificationEmailParams {
  to: string;
  subject: string;
  html: string;
  url?: string;
}

export type SendResult =
  | { ok: true; id: string }
  | {
      ok: false;
      reason: "no_api_key" | "resend_error" | "exception";
      message: string;
    };

const DEFAULT_FROM = "Čo? Kde? Kam? <podpora@cokdekam.sk>";

/**
 * Sends email via Resend (signup verification, password reset).
 * Returns a typed result for logging; callers should await inside try/catch
 * so failures never break the auth HTTP response.
 */
export async function sendVerificationEmail(
  params: SendVerificationEmailParams,
  apiKey: string | undefined,
  fromAddress: string | undefined,
  channel: AuthEmailChannel,
  logContext?: { userId?: string },
): Promise<SendResult> {
  const domain = recipientDomainFromEmail(params.to);
  const isProd = env.NODE_ENV === "production";

  if (!apiKey) {
    const msg = "RESEND_API_KEY not set, skipping email";
    logAuthEmailEvent({
      severity: isProd ? "ERROR" : "WARNING",
      event: "auth_email_resend_skip",
      channel,
      reason: "no_api_key",
      message: msg,
      recipientDomain: domain,
      userId: logContext?.userId,
    });
    return { ok: false, reason: "no_api_key", message: msg };
  }

  const from = fromAddress ?? DEFAULT_FROM;

  try {
    const resend = new Resend(apiKey);
    const res = await resend.emails.send({
      from,
      to: params.to,
      subject: params.subject,
      html: params.html,
    });

    if (res.error) {
      const err = res.error as { name?: string; message?: string };
      const name = err.name ?? "unknown";
      const message = err.message ?? JSON.stringify(res.error);
      logAuthEmailEvent({
        severity: "ERROR",
        event: "auth_email_resend_fail",
        channel,
        reason: "resend_error",
        message,
        recipientDomain: domain,
        resendErrorName: name,
        userId: logContext?.userId,
      });
      return { ok: false, reason: "resend_error", message };
    }

    const id = res.data.id;
    logAuthEmailEvent({
      severity: "INFO",
      event: "auth_email_resend_ok",
      channel,
      recipientDomain: domain,
      resendId: id,
      userId: logContext?.userId,
    });
    return { ok: true, id };
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    logAuthEmailEvent({
      severity: "ERROR",
      event: "auth_email_resend_fail",
      channel,
      reason: "exception",
      message,
      recipientDomain: domain,
      userId: logContext?.userId,
    });
    return { ok: false, reason: "exception", message };
  }
}
