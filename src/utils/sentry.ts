/* eslint-disable @typescript-eslint/no-explicit-any */

import * as Sentry from "@sentry/nextjs";
type logLevel = "debug" | "info" | "warning" | "error" | "fatal";

export function logEvent(message: string, category: string, data?: Record<string, any>, level: logLevel = "info", error?: unknown) {
  Sentry.addBreadcrumb({
    message,
    category,
    data,
    level,
  });
  if (error) {
    Sentry.captureException(error as Error, { extra: data });
  }
  Sentry.captureMessage(message, level);
}
