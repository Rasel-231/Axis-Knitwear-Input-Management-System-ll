import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.join(process.cwd(), '.env') });

// Central, typed access point for all environment variables.
// Nothing else in the app should call process.env directly.
export default {
  env: process.env.NODE_ENV || 'development',
  port: process.env.PORT || 5000,

  database_url: process.env.DATABASE_URL as string,
  redis_url: process.env.REDIS_URL || 'redis://localhost:6379',

  jwt: {
    access_secret: process.env.JWT_ACCESS_SECRET as string,
    access_expires_in: process.env.JWT_ACCESS_EXPIRES_IN || '15m',
    refresh_secret: process.env.JWT_REFRESH_SECRET as string,
    refresh_expires_in: process.env.JWT_REFRESH_EXPIRES_IN || '30d',
  },

  bcrypt_salt_rounds: Number(process.env.BCRYPT_SALT_ROUNDS) || 12,

  cookie: {
    secure: process.env.NODE_ENV === 'production',
  },

  mail: {
    host: process.env.MAIL_HOST as string,
    port: Number(process.env.MAIL_PORT) || 587,
    user: process.env.MAIL_USER as string,
    pass: process.env.MAIL_PASS as string,
  },

  ai: {
    anthropic_api_key: process.env.ANTHROPIC_API_KEY as string,
  },
};
