/**
 * Single-line JSON logs for Google Cloud Logging (parseable jsonPayload).
 * Never log secrets, full reset URLs, or API keys.
 */

export type AuthEmailChannel = "verification" | "password_reset";

export type AuthLogSeverity =
  | "DEBUG"
  | "INFO"
  | "NOTICE"
  | "WARNING"
  | "ERROR"
  | "CRITICAL";

const basePayload = (
  severity: AuthLogSeverity,
  event: string,
  rest: Record<string, unknown>,
) =>
  JSON.stringify({
    severity,
    event,
    time: new Date().toISOString(),
    ...rest,
  });

/** Write one JSON object per line to stdout (Cloud Logging picks up jsonPayload). */
export function logAuthStructured(
  severity: AuthLogSeverity,
  event: string,
  fields: Record<string, unknown>,
): void {
  console.log(basePayload(severity, event, fields));
}

export function logAuthEmailEvent(fields: {
  severity: AuthLogSeverity;
  event:
    | "auth_email_resend_skip"
    | "auth_email_resend_ok"
    | "auth_email_resend_fail";
  channel: AuthEmailChannel;
  userId?: string;
  reason?: string;
  message?: string;
  recipientDomain?: string;
  resendErrorName?: string;
  resendId?: string;
}): void {
  const { severity, event, ...rest } = fields;
  logAuthStructured(severity, event, rest);
}

export function logAuthEmailCallbackError(fields: {
  channel: AuthEmailChannel;
  userId: string;
  message: string;
}): void {
  logAuthStructured("ERROR", "auth_email_callback_error", {
    channel: fields.channel,
    userId: fields.userId,
    message: fields.message,
  });
}

export function logAuthConfig(fields: { resendConfigured: boolean }): void {
  logAuthStructured("INFO", "auth_config", {
    resendConfigured: fields.resendConfigured,
  });
}

export function recipientDomainFromEmail(email: string): string | undefined {
  const i = email.lastIndexOf("@");
  if (i <= 0 || i === email.length - 1) return undefined;
  return email.slice(i + 1);
}
