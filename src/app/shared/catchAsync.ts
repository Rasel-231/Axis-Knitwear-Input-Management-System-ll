import { NextFunction, Request, RequestHandler, Response } from 'express';

/**
 * Wraps an async Express controller/route handler so that any rejected
 * promise (thrown error, await failure, Zod/Prisma error, etc.) is
 * automatically forwarded to `next()` and handled by globalErrorHandler.
 *
 * This means individual controllers never need their own try/catch block:
 *
 *   const createInput = catchAsync(async (req: Request, res: Response) => {
 *     const result = await InputService.createInput(req.body);
 *     sendResponse<IInput>(res, {
 *       statusCode: httpStatus.OK,
 *       success: true,
 *       message: 'Input created successfully',
 *       data: result,
 *     });
 *   });
 */
const catchAsync =
  (fn: RequestHandler): RequestHandler =>
  (req: Request, res: Response, next: NextFunction): void => {
    Promise.resolve(fn(req, res, next)).catch((error) => next(error));
  };

export default catchAsync;
