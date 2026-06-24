import cors from "cors";
import express, { Application } from "express";
import helmet from "helmet";
import {
  errorHandler,
  notFoundHandler,
} from "./config/middleware/errorHandler";
import { userRouter } from "./modules/users/users.routes";

export const createApp = (): Application => {
  const app = express();
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  app.use(helmet());
  app.use(
    cors({
      origin: process.env.CORS_ORIGIN || "http://localhost:3000",
      methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
      allowedHeaders: [
        "Content-Type",
        "Authorization",
        "Accept",
        "Origin",
        "User-Agent",
      ],
      credentials: true,
    }),
  );
  app.use("/api/v1", userRouter);
  app.use(errorHandler);
  app.use(notFoundHandler);
  return app;
};
