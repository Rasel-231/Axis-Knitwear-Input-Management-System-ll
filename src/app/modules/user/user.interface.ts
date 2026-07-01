import { User } from '@prisma/client';

// Re-export Prisma's generated type instead of hand-rolling an interface
// that could drift from the actual DB schema.
export type IUser = User;

// Safe subset returned to clients — password is never sent back.
export type IUserResponse = Omit<IUser, 'password'>;

export type IUserFilters = {
  searchTerm?: string;
};
