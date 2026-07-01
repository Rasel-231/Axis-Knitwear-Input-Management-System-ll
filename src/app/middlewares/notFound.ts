import { NextFunction, Request, Response } from 'express';

const notFound = (req: Request, res: Response, _next: NextFunction): void => {
  res.status(404).json({
    success: false,
    message: 'Not Found',
    errorMessages: [{ path: req.originalUrl, message: 'API route not found' }],
  });
};

export default notFound;
