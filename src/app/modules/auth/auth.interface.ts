import { ENUM_USER_ROLE } from '../../../interfaces/common';

export type ILoginUser = {
  email: string;
  password: string;
};

export type ILoginUserResponse = {
  accessToken: string;
  refreshToken: string;
};

export type IRefreshTokenResponse = {
  accessToken: string;
};

// Shape of the decoded JWT payload used across auth/user/rbac.
export type IJwtPayload = {
  userId: string;
  email: string;
  role: ENUM_USER_ROLE;
};
