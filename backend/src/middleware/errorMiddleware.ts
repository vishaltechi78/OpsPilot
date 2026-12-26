
import { Request, Response, NextFunction } from "express";

interface ApiError extends Error {
  code?: number | string;
  status?: number;
  statusCode?: number;
  type?: string;
}

const errorMiddleware = (
  error: ApiError,
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {
  console.error("API Error:", error);

  // MongoDB duplicate-key error
  if (error.code === 11000) {
    res.status(409).json({
      success: false,
      message: "A record with this value already exists",
    });
    return;
  }

  // Malformed JSON error from express.json()
  if (
    error instanceof SyntaxError &&
    error.status === 400 &&
    error.type === "entity.parse.failed"
  ) {
    res.status(400).json({
      success: false,
      message: "Invalid JSON request body",
    });
    return;
  }

  // Preserve an explicitly assigned HTTP status
  const statusCode =
    res.statusCode >= 400
      ? res.statusCode
      : error.statusCode || error.status || 500;

  res.status(statusCode).json({
    success: false,
    message:
      statusCode === 404
        ? error.message
        : "Internal server error",
  });
};

export default errorMiddleware;
