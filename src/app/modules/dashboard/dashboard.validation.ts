import { z } from 'zod';

// Dashboard currently exposes only a single read-only GET endpoint
// (no body/query to validate), so this file is intentionally minimal —
// kept only for structural consistency with the other modules.
// Add schemas here if/when Admin-configurable "demand target" endpoints
// (POST/PATCH) are introduced.

const emptyZodSchema = z.object({});

export const DashboardValidation = { emptyZodSchema };
