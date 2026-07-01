import { NextFunction, Request, Response } from 'express';
import { JwtPayload } from 'jsonwebtoken';
import httpStatus from 'http-status';
import config from '../../config';
import ApiError from '../../errors/ApiError';
import { jwtHelpers } from '../shared/jwtHelpers';
import { ENUM_USER_ROLE } from '../../interfaces/common';

// Extend Express's Request so req.user is typed everywhere downstream
// (controllers, rbac.ts) instead of `any`.
declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Express {
    interface Request {
      user?: JwtPayload & { userId: string; role: ENUM_USER_ROLE };
    }
  }
}

/**
 * Authentication middleware. Reads the JWT from the HTTP-only cookie
 * `accessToken`, verifies it, and attaches the decoded payload to req.user.
 * Does NOT check role — that's rbac.ts's job, chained after this.
 *
 *   router.get('/', auth(), DashboardController.getWip);
 *   router.patch('/:id/status', auth(), rbac(ENUM_USER_ROLE.ADMIN), InputController.updateStatus);
 */
const auth = () =>
  async (req: Request, _res: Response, next: NextFunction): Promise<void> => {
    try {
      const token = req.cookies?.accessToken;

      if (!token) {
        throw new ApiError(httpStatus.UNAUTHORIZED, 'You are not authorized');
      }

      const verifiedUser = jwtHelpers.verifyToken(token, config.jwt.access_secret);
      req.user = verifiedUser as Request['user'];

      next();
    } catch (error) {
      next(error);
    }
  };

export default auth;
