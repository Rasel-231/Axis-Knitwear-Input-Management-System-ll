import { NextFunction, Request, Response } from 'express';
import httpStatus from 'http-status';
import ApiError from '../../errors/ApiError';
import { ENUM_USER_ROLE } from '../../interfaces/common';

/**
 * Role-based authorization. Must run AFTER auth() so req.user is populated.
 * Accepts one or more allowed roles:
 *
 *   router.get('/', auth(), rbac(ENUM_USER_ROLE.ADMIN, ENUM_USER_ROLE.USER), ...)
 *   router.delete('/:id', auth(), rbac(ENUM_USER_ROLE.ADMIN), ...)
 */
const rbac =
  (...allowedRoles: ENUM_USER_ROLE[]) =>
  (req: Request, _res: Response, next: NextFunction): void => {
    if (!req.user) {
      throw new ApiError(httpStatus.UNAUTHORIZED, 'You are not authorized');
    }

    if (!allowedRoles.includes(req.user.role)) {
      throw new ApiError(httpStatus.FORBIDDEN, 'Forbidden: insufficient permissions');
    }

    next();
  };

export default rbac;
