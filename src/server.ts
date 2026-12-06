import { createServer } from "node:http";
import app from "./app";
import { env } from "./shared/config/env";

const PORT = env.PORT;

const server = createServer(app);

server.listen(PORT, () => {
  console.log(`Listening on http://localhost:${PORT}`);
});
