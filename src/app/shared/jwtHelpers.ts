import jwt, { JwtPayload, Secret, SignOptions } from 'jsonwebtoken';

// Thin, typed wrapper around jsonwebtoken so no module ever imports
// `jwt` directly or handles tokens with `any`.
const createToken = (
  payload: Record<string, unknown>,
  secret: Secret,
  expiresIn: string,
): string => {
  return jwt.sign(payload, secret, { expiresIn } as SignOptions);
};

const verifyToken = (token: string, secret: Secret): JwtPayload => {
  return jwt.verify(token, secret) as JwtPayload;
};

export const jwtHelpers = { createToken, verifyToken };
