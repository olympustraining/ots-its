type LogLevel = "DEBUG" | "INFO" | "WARN" | "ERROR";

interface LogPayload {
  context?: string;
  data?: Record<string, unknown> | unknown;
  error?: Error | unknown;
}

class Logger {
  private formatMessage(level: LogLevel, message: string, payload?: LogPayload): string {
    const timestamp = new Date().toISOString();
    const context = payload?.context ? `[${payload.context}]` : "";
    return `${timestamp} ${level} ${context} ${message}`.replace(/\s+/g, " ").trim();
  }

  debug(message: string, payload?: LogPayload): void {
    if (process.env.NODE_ENV !== "production") {
      console.debug(this.formatMessage("DEBUG", message, payload), payload?.data ?? "");
    }
  }

  info(message: string, payload?: LogPayload): void {
    console.info(this.formatMessage("INFO", message, payload), payload?.data ?? "");
  }

  warn(message: string, payload?: LogPayload): void {
    console.warn(this.formatMessage("WARN", message, payload), payload?.data ?? "");
  }

  error(message: string, payload?: LogPayload): void {
    const errorDetails = payload?.error instanceof Error 
      ? { message: payload.error.message, stack: payload.error.stack }
      : payload?.error;

    console.error(
      this.formatMessage("ERROR", message, payload),
      payload?.data ?? "",
      errorDetails ?? ""
    );
  }
}

export const logger = new Logger();
