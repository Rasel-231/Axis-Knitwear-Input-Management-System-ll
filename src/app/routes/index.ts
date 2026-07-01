import express from 'express';
import { AuthRoutes } from '../modules/auth/auth.route';
import { UserRoutes } from '../modules/user/user.route';
import { InputRoutes } from '../modules/input/input.route';
import { DashboardRoutes } from '../modules/dashboard/dashboard.route';
import { AiAgentRoutes } from '../modules/ai-agent/ai-agent.route';

const router = express.Router();

const moduleRoutes = [
  { path: '/auth', route: AuthRoutes },
  { path: '/users', route: UserRoutes },
  { path: '/inputs', route: InputRoutes },
  { path: '/dashboard', route: DashboardRoutes },
  { path: '/ai-agent', route: AiAgentRoutes },
];

moduleRoutes.forEach((r) => router.use(r.path, r.route));

export default router;
