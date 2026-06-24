import { NextFunction, Request, Response } from "express";
import ApiError from "./ApiError";

export const notFoundHandler = (req: Request, res: Response) => {
  res
    .status(404)
    .json({ success: false, message: `Route ${req.originalUrl} not found` });
};

export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const isApiError = err instanceof ApiError;
  const statusCode = isApiError ? err.statusCode : 500;
  const message = isApiError ? err.message : "Internal server error";

  if (statusCode >= 500) {
    console.error(err.message, {
      path: req.originalUrl,
      method: req.method,
      stack: err.stack,
    });
  } else {
    console.warn(err.message, { path: req.originalUrl, method: req.method });
  }

  res.status(statusCode).json({
    success: false,
    message,
    ...(isApiError && (err as ApiError).details
      ? { details: (err as ApiError).details }
      : {}),
  });
};
