// Generic, reusable types shared across the whole app.
// Nothing here should ever depend on a specific module (auth/user/input/etc).

export type IGenericErrorMessage = {
  path: string | number;
  message: string;
};

export type IGenericErrorResponse = {
  statusCode: number;
  message: string;
  errorMessages: IGenericErrorMessage[];
};

// Pagination / list metadata returned alongside array responses.
export type IMeta = {
  page: number;
  limit: number;
  total: number;
  totalPage?: number;
};

// Standard pagination + sorting query options accepted by service layer
// list/getAll functions (e.g. input.service.ts, dashboard.service.ts).
export type IPaginationOptions = {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
};

// RBAC roles. Kept here (not in auth.interface.ts) because middlewares/rbac.ts
// and multiple modules need it without importing across module boundaries.
export enum ENUM_USER_ROLE {
  ADMIN = 'ADMIN',
  USER = 'USER',
}
