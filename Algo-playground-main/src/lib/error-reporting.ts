// Simple client-side error reporter for the root error boundary.
// Logs to the console — plug in your own error tracking service (Sentry,
// LogRocket, etc.) here if you want production error monitoring.
type ReportOptions = {
  mechanism?: "manual" | "onerror" | "unhandledrejection" | "react_error_boundary";
  handled?: boolean;
  severity?: "error" | "warning" | "info";
};

export function reportError(
  error: unknown,
  context: Record<string, unknown> = {},
  options: ReportOptions = {},
) {
  if (typeof window === "undefined") return;
  console.error("[AlgoPlayground] Unhandled error:", error, {
    route: window.location.pathname,
    ...context,
    ...options,
  });
}
