import { NextFunction, Request, RequestHandler, Response } from 'express';
import { AnyZodObject } from 'zod';

/**
 * Generic Zod validation middleware. Every module's validation.ts exports
 * an AnyZodObject wrapping { body, query?, params? }, e.g.:
 *
 *   export const createInputZodSchema = z.object({
 *     body: z.object({ type: z.enum(['CUTTING','SEWING','RIB']), quantity: z.number() }),
 *   });
 *
 * Usage in a route file:
 *   router.post('/', validateRequest(InputValidation.createInputZodSchema), InputController.createInput);
 */
const validateRequest =
  (schema: AnyZodObject): RequestHandler =>
  async (req: Request, _res: Response, next: NextFunction): Promise<void> => {
    try {
      await schema.parseAsync({
        body: req.body,
        query: req.query,
        params: req.params,
      });
      next();
    } catch (error) {
      next(error); // forwarded to globalErrorHandler -> handleZodError
    }
  };

export default validateRequest;
