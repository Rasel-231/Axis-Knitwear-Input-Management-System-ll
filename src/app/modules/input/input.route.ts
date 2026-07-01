import express from 'express';
import auth from '../../middlewares/auth';
import rbac from '../../middlewares/rbac';
import validateRequest from '../../middlewares/validateRequest';
import { ENUM_USER_ROLE } from '../../../interfaces/common';
import { InputValidation } from './input.validation';
import { InputController } from './input.controller';

const router = express.Router();

// Admin + User can submit Cutting/Sewing/Rib inputs
router.post(
  '/',
  auth(),
  rbac(ENUM_USER_ROLE.ADMIN, ENUM_USER_ROLE.USER),
  validateRequest(InputValidation.createInputZodSchema),
  InputController.createInput,
);

// Both roles can view (User = read-only by virtue of no PATCH/DELETE access)
router.get('/', auth(), rbac(ENUM_USER_ROLE.ADMIN, ENUM_USER_ROLE.USER), InputController.getAllInputs);

// Only Admin can Accept/Reject
router.patch(
  '/:id/status',
  auth(),
  rbac(ENUM_USER_ROLE.ADMIN),
  validateRequest(InputValidation.updateInputStatusZodSchema),
  InputController.updateInputStatus,
);

export const InputRoutes = router;
