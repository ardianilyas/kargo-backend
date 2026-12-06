import pinoHttp from "pino-http";
import { randomUUID } from "node:crypto";
import { baseLogger } from "./logger";

export const httpLogger = pinoHttp({
  logger: baseLogger,

  genReqId: (_req, res) => {
    const reqId = randomUUID();

    res.setHeader("X-Request-Id", reqId);

    return reqId;
  },

  customLogLevel: (_req, res, err) => {
    if (err || res.statusCode >= 500) {
      return "error";
    }

    if (res.statusCode >= 400) {
      return "warn";
    }

    return "info";
  },

  serializers: {
    req: (req) => ({
      reqId: req.id,
      method: req.method,
      url: req.url,
      remoteAddress: req.remoteAddress,
    }),

    res: (res) => ({
      statusCode: res.statusCode,
    }),
  },
});
