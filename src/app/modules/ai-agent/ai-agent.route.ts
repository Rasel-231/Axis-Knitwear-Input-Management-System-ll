import express from 'express';
import auth from '../../middlewares/auth';
import rbac from '../../middlewares/rbac';
import validateRequest from '../../middlewares/validateRequest';
import { ENUM_USER_ROLE } from '../../../interfaces/common';
import { AiAgentValidation } from './ai-agent.validation';
import { AiAgentController } from './ai-agent.controller';

const router = express.Router();

// Both roles can query; retrieveContext() internally scopes what data
// a USER vs ADMIN session is allowed to see.
router.post(
  '/query',
  auth(),
  rbac(ENUM_USER_ROLE.ADMIN, ENUM_USER_ROLE.USER),
  validateRequest(AiAgentValidation.chatQueryZodSchema),
  AiAgentController.queryAgent,
);

export const AiAgentRoutes = router;
