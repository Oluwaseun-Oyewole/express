import "reflect-metadata";

import { createApp } from "./app";
import { config } from "./config/config";
import { AppDataSource } from "./database/data-source";

async function bootstrap() {
  const app = createApp();

  try {
    await AppDataSource.initialize();

    const server = app.listen(config.PORT, () =>
      console.log(`Server is running on port ${config.PORT}`),
    );
    const shutdown = async () => {
      server.close(async () => {
        console.log("Server closed");
        await AppDataSource.destroy();
      });
      process.exit(0);
    };

    process.on("SIGTERM", () => shutdown());
    process.on("SIGINT", () => shutdown());

    console.log("Database connected successfully");
  } catch (error) {
    console.error("Error connecting to the database:", error);
    process.exit(1);
  }
}
bootstrap().catch((error) => console.log({ error }));
