import { InputStatus, InputType } from '@prisma/client';

// WIP = Work In Progress: how many units of each type are currently
// sitting in each status (Pending/Accepted/Rejected).
export type IWipSummaryItem = {
  type: InputType;
  status: InputStatus;
  totalQuantity: number;
  count: number;
};

export type IDemandItem = {
  type: InputType;
  targetQuantity: number;
  achievedQuantity: number;
};

export type IDashboardSummary = {
  wip: IWipSummaryItem[];
  demand: IDemandItem[];
};
