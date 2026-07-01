// Custom error class so services can throw semantically meaningful,
// HTTP-status-aware errors instead of generic Error objects / `any`.
// Example: throw new ApiError(httpStatus.NOT_FOUND, 'Input record not found');

class ApiError extends Error {
  statusCode: number;

  constructor(statusCode: number, message: string, stack = '') {
    super(message);
    this.statusCode = statusCode;

    if (stack) {
      this.stack = stack;
    } else {
      Error.captureStackTrace(this, this.constructor);
    }
  }
}

export default ApiError;
