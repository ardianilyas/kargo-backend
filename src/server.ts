import { toNodeHandler } from "better-auth/node";
import express, { type Request, type Response } from "express";
import { auth } from "./shared/lib/auth";
import { errorHandler } from "./shared/middlewares/error-handler";
import { env } from "./shared/config/env";
import apiRoute from "./shared/routes";
import { httpLogger } from "./shared/utils/logger/http-logger";

const app = express();
const PORT = env.PORT;

app.use(httpLogger);

app.all("/api/auth/*splat", toNodeHandler(auth));

app.use(express.json());

app.use("/api", apiRoute);

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Listening on http://localhost:${PORT}`);
});

export default app;
