import { toNodeHandler } from "better-auth/node";
import express from "express";
import { auth } from "./shared/lib/auth";
import { errorHandler } from "./shared/middlewares/error-handler.middleware";
import apiRoute from "./shared/routes";
import { httpLogger } from "./shared/utils/logger/http-logger";
import cors from "cors";

const app = express();

app.use(
  cors({
    origin: "http://localhost:3001",
    credentials: true,
  })
)

app.use(httpLogger);

app.all("/api/auth/*splat", toNodeHandler(auth));

app.use(express.json());

app.use("/api", apiRoute);

app.use(errorHandler);

export default app;
