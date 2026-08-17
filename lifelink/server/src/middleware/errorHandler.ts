import type { NextFunction, Request, Response } from 'express';
import { AppError } from '../utils/appError.js';
import { errorResponse } from '../utils/apiResponse.js';

export const notFoundHandler = (req: Request, res: Response, next: NextFunction) => {
  next(new AppError(`Route not found: ${req.originalUrl}`, 404));
};

export const globalErrorHandler = (
  err: AppError,
  _req: Request,
  res: Response,
  _next: NextFunction,
) => {
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Something went wrong';

  res.status(statusCode).json(errorResponse(message));
};
