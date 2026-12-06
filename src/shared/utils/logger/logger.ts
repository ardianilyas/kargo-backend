import { env } from "@/shared/config/env";
import { mkdirSync } from "node:fs";
import path from "node:path";
import pino from "pino";

const logDir = path.resolve("logs");

mkdirSync(logDir, { recursive: true });

const rollOptions = {
  frequency: "daily",
  dateFormat: "yyyy-MM-dd",
  mkdir: true,
  limit: {
    count: 30,
  },
};

const appTransport = pino.transport({
  target: "pino-roll",
  options: {
    ...rollOptions,
    file: path.join(logDir, "app"),
  },
});

const errorTransport = pino.transport({
  target: "pino-roll",
  options: {
    ...rollOptions,
    file: path.join(logDir, "error"),
  },
});

const streams = pino.multistream([
  {
    stream: appTransport,
  },
  {
    level: "error",
    stream: errorTransport,
  },
]);

export const baseLogger = pino(
  {
    level: env.LOG_LEVEL || "info",

    base: {
      service: "kargo",
      environment: env.NODE_ENV || "development",
    },

    timestamp: pino.stdTimeFunctions.isoTime,

    redact: {
      paths: [
        "password",
        "*.password",
        "token",
        "*.token",
        "authorization",
        "req.headers.authorization",
        "req.headers.cookie",
      ],
      censor: "[REDACTED]",
    },

    serializers: {
      err: pino.stdSerializers.err,
    },
  },

  streams
);
