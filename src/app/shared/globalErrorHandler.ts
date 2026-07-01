import { ErrorRequestHandler } from 'express';
import { Prisma } from '@prisma/client';
import { ZodError } from 'zod';
import config from '../../config';
import ApiError from '../../errors/ApiError';
import handleZodError from '../../errors/handleZodError';
import handlePrismaError from '../../errors/handlePrismaError';
import { IGenericErrorMessage } from '../../interfaces/common';

/**
 * Single place where every thrown/forwarded error (from catchAsync, from
 * validateRequest's Zod parse, from Prisma, or a manual ApiError in a
 * service) is normalized into one consistent JSON response shape.
 * Must be registered LAST in app.ts, after all routes.
 */
const globalErrorHandler: ErrorRequestHandler = (error, req, res, _next) => {
  let statusCode = 500;
  let message = 'Something went wrong!';
  let errorMessages: IGenericErrorMessage[] = [];

  if (error instanceof ZodError) {
    const parsed = handleZodError(error);
    statusCode = parsed.statusCode;
    message = parsed.message;
    errorMessages = parsed.errorMessages;
  } else if (error instanceof Prisma.PrismaClientKnownRequestError) {
    const parsed = handlePrismaError(error);
    statusCode = parsed.statusCode;
    message = parsed.message;
    errorMessages = parsed.errorMessages;
  } else if (error instanceof ApiError) {
    statusCode = error.statusCode;
    message = error.message;
    errorMessages = error.message ? [{ path: '', message: error.message }] : [];
  } else if (error instanceof Error) {
    message = error.message;
    errorMessages = error.message ? [{ path: '', message: error.message }] : [];
  }

  res.status(statusCode).json({
    success: false,
    message,
    errorMessages,
    stack: config.env !== 'production' ? error?.stack : undefined,
  });
};

export default globalErrorHandler;
