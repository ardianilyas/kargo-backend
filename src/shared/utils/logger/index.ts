import { baseLogger } from "./logger";
import type { AppLogger, LoggerOptions, RequestLoggerOptions } from "./types";

export function createLogger(
  options: LoggerOptions,
): AppLogger {
  return baseLogger.child({
    module: options.module,
  });
}

export function createRequestLogger(
  options: RequestLoggerOptions,
): AppLogger {
  return baseLogger.child({
    reqId: options.reqId,
  });
}

export function createModuleLogger(
  logger: AppLogger,
  module: string,
): AppLogger {
  return logger.child({ module });
}

export { baseLogger };

export type {
  AppLogger,
  LogModule,
  LogAction,
  LogContext,
  LoggerOptions,
  RequestLoggerOptions,
} from "./types";
