import { Request, Response, NextFunction } from 'express';

// Error Interface
interface CustomError extends Error {
  statusCode?: number;
}

// Global Error Handler Middleware
export const errorHandler = (
  err: CustomError,
  res: Response,
): void => {
  console.error('Error:', err);

  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal Server Error';

  res.status(statusCode).json({
    success: false,
    message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
};

// 404 Not Found Handler
export const notFoundHandler = (
  res: Response,
): void => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
  });
};

