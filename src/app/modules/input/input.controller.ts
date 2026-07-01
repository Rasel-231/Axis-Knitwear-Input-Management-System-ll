import { Request, Response } from 'express';
import httpStatus from 'http-status';
import pick from '../../shared/pick';
import catchAsync from '../../shared/catchAsync';
import sendResponse from '../../shared/sendResponse';
import { InputService } from './input.service';
import { IInput } from './input.interface';

const inputFilterableFields = ['type', 'status', 'searchTerm'];
const paginationFields = ['page', 'limit', 'sortBy', 'sortOrder'];

const createInput = catchAsync(async (req: Request, res: Response) => {
  const userId = req.user?.userId as string;
  const result = await InputService.createInput(req.body, userId);

  sendResponse<IInput>(res, {
    statusCode: httpStatus.CREATED,
    success: true,
    message: 'Input submitted successfully, pending admin approval',
    data: result,
  });
});

const getAllInputs = catchAsync(async (req: Request, res: Response) => {
  const filters = pick(req.query, inputFilterableFields);
  const options = pick(req.query, paginationFields);

  const result = await InputService.getAllInputs(filters, options);

  sendResponse<IInput[]>(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Inputs retrieved successfully',
    meta: result.meta,
    data: result.data,
  });
});

const updateInputStatus = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await InputService.updateInputStatus(id, req.body);

  sendResponse<IInput>(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: `Input ${result.status.toLowerCase()} successfully`,
    data: result,
  });
});

export const InputController = { createInput, getAllInputs, updateInputStatus };
