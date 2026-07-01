import express from 'express';
import auth from '../../middlewares/auth';
import rbac from '../../middlewares/rbac';
import validateRequest from '../../middlewares/validateRequest';
import { ENUM_USER_ROLE } from '../../../interfaces/common';
import { UserValidation } from './user.validation';
import { UserController } from './user.controller';

const router = express.Router();

router.post('/register', validateRequest(UserValidation.createUserZodSchema), UserController.createUser);
router.get('/', auth(), rbac(ENUM_USER_ROLE.ADMIN), UserController.getAllUsers);

export const UserRoutes = router;
