import { Request, Response } from 'express';
import httpStatus from 'http-status';
import catchAsync from '../../shared/catchAsync';
import sendResponse from '../../shared/sendResponse';
import { DashboardService } from './dashboard.service';
import { IDashboardSummary } from './dashboard.interface';

// Single GET endpoint for both roles — read-only by design (no
// POST/PATCH/DELETE exist on this route). Admin's "full control" over
// the underlying data happens through the input module's status-update
// endpoint, not through the dashboard itself.
const getDashboardSummary = catchAsync(async (_req: Request, res: Response) => {
  const result = await DashboardService.getDashboardSummary();

  sendResponse<IDashboardSummary>(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Dashboard summary retrieved successfully',
    data: result,
  });
});

export const DashboardController = { getDashboardSummary };
