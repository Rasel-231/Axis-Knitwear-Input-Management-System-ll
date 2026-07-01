import bcrypt from 'bcrypt';
import prisma from '../../../config/db';
import config from '../../../config';
import { IUser, IUserResponse } from './user.interface';

const stripPassword = (user: IUser): IUserResponse => {
  const { password: _password, ...rest } = user;
  return rest;
};

const createUser = async (payload: Pick<IUser, 'name' | 'email' | 'password' | 'role'>): Promise<IUserResponse> => {
  const hashedPassword = await bcrypt.hash(payload.password, config.bcrypt_salt_rounds);

  const user = await prisma.user.create({
    data: { ...payload, password: hashedPassword },
  });

  return stripPassword(user);
};

const getAllUsers = async (): Promise<IUserResponse[]> => {
  const users = await prisma.user.findMany({ orderBy: { createdAt: 'desc' } });
  return users.map(stripPassword);
};

const getSingleUser = async (id: string): Promise<IUserResponse | null> => {
  const user = await prisma.user.findUnique({ where: { id } });
  return user ? stripPassword(user) : null;
};

export const UserService = { createUser, getAllUsers, getSingleUser };
