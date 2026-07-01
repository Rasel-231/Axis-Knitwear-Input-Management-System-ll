import bcrypt from 'bcrypt';
import httpStatus from 'http-status';
import prisma from '../../../config/db';
import config from '../../../config';
import ApiError from '../../../errors/ApiError';
import { jwtHelpers } from '../../shared/jwtHelpers';
import { ILoginUser, ILoginUserResponse, IRefreshTokenResponse, IJwtPayload } from './auth.interface';

const loginUser = async (payload: ILoginUser): Promise<ILoginUserResponse> => {
  const { email, password } = payload;

  const user = await prisma.user.findUnique({ where: { email } });

  if (!user) {
    throw new ApiError(httpStatus.NOT_FOUND, 'User does not exist');
  }

  const isPasswordMatched = await bcrypt.compare(password, user.password);

  if (!isPasswordMatched) {
    throw new ApiError(httpStatus.UNAUTHORIZED, 'Incorrect email or password');
  }

  const jwtPayload: IJwtPayload = { userId: user.id, email: user.email, role: user.role as IJwtPayload['role'] };

  const accessToken = jwtHelpers.createToken(jwtPayload, config.jwt.access_secret, config.jwt.access_expires_in);
  const refreshToken = jwtHelpers.createToken(jwtPayload, config.jwt.refresh_secret, config.jwt.refresh_expires_in);

  return { accessToken, refreshToken };
};

const refreshToken = async (token: string): Promise<IRefreshTokenResponse> => {
  let verifiedPayload: IJwtPayload;

  try {
    verifiedPayload = jwtHelpers.verifyToken(token, config.jwt.refresh_secret) as unknown as IJwtPayload;
  } catch (error) {
    throw new ApiError(httpStatus.UNAUTHORIZED, 'Invalid refresh token');
  }

  const user = await prisma.user.findUnique({ where: { id: verifiedPayload.userId } });

  if (!user) {
    throw new ApiError(httpStatus.NOT_FOUND, 'User does not exist');
  }

  const newAccessToken = jwtHelpers.createToken(
    { userId: user.id, email: user.email, role: user.role },
    config.jwt.access_secret,
    config.jwt.access_expires_in,
  );

  return { accessToken: newAccessToken };
};

export const AuthService = { loginUser, refreshToken };
