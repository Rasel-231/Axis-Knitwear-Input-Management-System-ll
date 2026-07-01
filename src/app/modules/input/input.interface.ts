import { Input, InputStatus, InputType } from '@prisma/client';

export type IInput = Input;

export type ICreateInput = {
  type: InputType;
  quantity: number;
  remarks?: string;
};

export type IUpdateInputStatus = {
  status: InputStatus;
};

export type IInputFilters = {
  type?: InputType;
  status?: InputStatus;
  searchTerm?: string;
};
