import { StatusCodes } from "http-status-codes";

class ApiError extends Error {
  statusCode: number;
  message: string;
  details: boolean;

  constructor(statusCode: number, message: string) {
    super(message);
    this.statusCode = statusCode;
    this.message = message;
  }
  notFound(message: string = "Resource not found") {
    return new ApiError(StatusCodes.NOT_FOUND, message);
  }

  badRequest(message: string = "Bad request") {
    return new ApiError(StatusCodes.BAD_REQUEST, message);
  }

  conflict(message: string = "Conflict") {
    return new ApiError(StatusCodes.CONFLICT, message);
  }

  internal(message: string = "Internal server error") {
    return new ApiError(StatusCodes.INTERNAL_SERVER_ERROR, message);
  }
}

export default ApiError;
