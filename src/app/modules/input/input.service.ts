import httpStatus from 'http-status';
import prisma from '../../../config/db';
import ApiError from '../../../errors/ApiError';
import { IPaginationOptions, IMeta } from '../../../interfaces/common';
import { getIO, SOCKET_EVENTS } from '../../../socket';
import { ICreateInput, IInput, IInputFilters, IUpdateInputStatus } from './input.interface';

const createInput = async (payload: ICreateInput, createdBy: string): Promise<IInput> => {
  const result = await prisma.input.create({
    data: { ...payload, createdBy },
  });

  // Real-time push: notify the Admin dashboard immediately that a new
  // Pending input has arrived, without the client having to poll.
  getIO().emit(SOCKET_EVENTS.INPUT_CREATED, result);

  return result;
};

const getAllInputs = async (
  filters: IInputFilters,
  options: IPaginationOptions,
): Promise<{ meta: IMeta; data: IInput[] }> => {
  const page = options.page || 1;
  const limit = options.limit || 10;
  const skip = (page - 1) * limit;

  const { type, status, searchTerm } = filters;

  const andConditions = [
    type ? { type } : {},
    status ? { status } : {},
    searchTerm ? { remarks: { contains: searchTerm, mode: 'insensitive' as const } } : {},
  ];

  const whereConditions = { AND: andConditions };

  const [data, total] = await Promise.all([
    prisma.input.findMany({
      where: whereConditions,
      skip,
      take: limit,
      orderBy: { createdAt: 'desc' },
    }),
    prisma.input.count({ where: whereConditions }),
  ]);

  return { meta: { page, limit, total, totalPage: Math.ceil(total / limit) }, data };
};

// Status cycle: PENDING -> ACCEPTED | REJECTED. Admin-only (enforced at route level).
const updateInputStatus = async (id: string, payload: IUpdateInputStatus): Promise<IInput> => {
  const existing = await prisma.input.findUnique({ where: { id } });

  if (!existing) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Input record not found');
  }

  const result = await prisma.input.update({
    where: { id },
    data: { status: payload.status },
  });

  // Push the status change to every connected client in real time
  // (e.g. the User who submitted it sees Pending -> Accepted instantly).
  getIO().emit(SOCKET_EVENTS.INPUT_STATUS_UPDATED, result);

  return result;
};

export const InputService = { createInput, getAllInputs, updateInputStatus };
