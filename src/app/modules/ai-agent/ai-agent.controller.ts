import { Request, Response } from 'express';
import httpStatus from 'http-status';
import catchAsync from '../../shared/catchAsync';
import sendResponse from '../../shared/sendResponse';
import { AiAgentService } from './ai-agent.service';
import { IChatResponse } from './ai-agent.interface';
import { ENUM_USER_ROLE } from '../../../interfaces/common';

const queryAgent = catchAsync(async (req: Request, res: Response) => {
  const { question } = req.body;
  const role = req.user?.role as ENUM_USER_ROLE;

  const result = await AiAgentService.queryAgent(question, role);

  sendResponse<IChatResponse>(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Answer generated successfully',
    data: result,
  });
});

export const AiAgentController = { queryAgent };
