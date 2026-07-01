import express from 'express';
import auth from '../../middlewares/auth';
import rbac from '../../middlewares/rbac';
import { ENUM_USER_ROLE } from '../../../interfaces/common';
import { DashboardController } from './dashboard.controller';

const router = express.Router();

// Both ADMIN and USER can read; real-time pushes (dashboard:wip-updated)
// are emitted from input.service.ts whenever status changes, so this GET
// is really just the initial-load snapshot.
router.get('/', auth(), rbac(ENUM_USER_ROLE.ADMIN, ENUM_USER_ROLE.USER), DashboardController.getDashboardSummary);

export const DashboardRoutes = router;
