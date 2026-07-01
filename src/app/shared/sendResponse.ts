import { Response } from 'express';
import { IMeta } from '../../interfaces/common';

/**
 * Shape every controller must pass into sendResponse().
 * `T` is the actual payload type — e.g. IInput, IInput[], IUser, null, etc.
 * Never widen this with `any`; pass the real Prisma/custom type.
 */
export type IApiResponse<T> = {
  statusCode: number;
  success: boolean;
  message?: string | null;
  meta?: IMeta | null;
  data?: T | null;
};

/**
 * Single source of truth for the API's response envelope. Every route in
 * every module must funnel its response through this — never call
 * res.json()/res.send() directly from a controller.
 *
 * Resulting JSON shape:
 * {
 *   "success": true,
 *   "message": "Input created successfully",
 *   "meta": { "page": 1, "limit": 10, "total": 42 },
 *   "data": { ... }
 * }
 */
const sendResponse = <T>(res: Response, apiResponse: IApiResponse<T>): void => {
  const responseBody: IApiResponse<T> = {
    success: apiResponse.success,
    message: apiResponse.message || null,
    meta: apiResponse.meta || null,
    data: apiResponse.data ?? null,
  };

  res.status(apiResponse.statusCode).json(responseBody);
};

export default sendResponse;
