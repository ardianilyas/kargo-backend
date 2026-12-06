import type { Logger } from "pino";

export type AppLogger = Logger;

// === can be added more later ===
export type LogModule =
  | "app"
  | "user.controller"
  | "user.service"
  | "user.worker"
  | "auth.service";

// === can be added more later ===
export type LogAction =
  | "user.update.requested"
  | "user.update.started"
  | "user.update.completed"
  | "user.update.failed"
  | "user.cache.invalidate"
  | "user.cache.invalidated"
  | "user.cleanup.started"
  | "user.cleanup.completed";

export type LogContext = {
  action: LogAction;
  [key: string]: unknown;
};

export type RequestLoggerOptions = {
  reqId: string;
};

export type LoggerOptions = {
  module: LogModule;
};
