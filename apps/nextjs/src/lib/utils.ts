import type { FieldErrors, FieldValues } from "react-hook-form";

import { toast } from "@cokdekam/ui/toast";

export function FlattenErrorMessagesFromValidator(
  errors: FieldErrors<FieldValues>,
): string[] {
  let messages: string[] = [];

  for (const error of Object.values(errors)) {
    if (error == null) continue;
    if (
      typeof error === "object" &&
      "message" in error &&
      error.message != null &&
      error.message !== ""
    ) {
      const msg = error.message;
      messages.push(typeof msg === "string" ? msg : JSON.stringify(msg));
    } else if (typeof error === "object") {
      messages = messages.concat(
        FlattenErrorMessagesFromValidator(error as FieldErrors<FieldValues>),
      );
    }
  }

  return messages;
}

export function outputErrorToToast<T extends FieldValues>(
  errors: FieldErrors<T>,
) {
  const errorMessages = FlattenErrorMessagesFromValidator(errors);
  toast.error(errorMessages[0], undefined);
  console.error("Validation errors: ", errors);
}

export const formatDate = (dateString: string | Date): string => {
  if (typeof dateString === "string") {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  } else {
    return dateString.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  }
};
