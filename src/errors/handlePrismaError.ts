import { Prisma } from '@prisma/client';
import { IGenericErrorMessage, IGenericErrorResponse } from '../interfaces/common';

// Translates common Prisma error codes into a friendly, consistent
// response instead of leaking raw Prisma internals to the client.
const handlePrismaError = (
  error: Prisma.PrismaClientKnownRequestError,
): IGenericErrorResponse => {
  let statusCode = 400;
  let message = 'Database Error';
  const errorMessages: IGenericErrorMessage[] = [];

  switch (error.code) {
    case 'P2002': {
      // Unique constraint violation
      const target = (error.meta?.target as string[])?.join(', ') || 'field';
      message = `Duplicate value for ${target}`;
      errorMessages.push({ path: target, message });
      break;
    }
    case 'P2025': {
      // Record not found (update/delete on missing row)
      statusCode = 404;
      message = 'Requested record not found';
      errorMessages.push({ path: '', message });
      break;
    }
    case 'P2003': {
      // Foreign key constraint failed
      message = 'Invalid reference to a related record';
      errorMessages.push({ path: (error.meta?.field_name as string) || '', message });
      break;
    }
    default: {
      message = error.message;
      errorMessages.push({ path: '', message });
    }
  }

  return { statusCode, message, errorMessages };
};

export default handlePrismaError;
