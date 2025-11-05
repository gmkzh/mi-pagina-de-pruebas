import { Router } from 'express';

import { RoleName } from '@prisma/client';

import { AnalyticsController } from '../controllers/analytics.controller';
import { authenticate, authorize } from '../middleware/auth';

const router = Router();
const controller = new AnalyticsController();

router.use(authenticate, authorize([RoleName.ADMIN, RoleName.SUPERVISOR, RoleName.ANALYST]));

router.get('/overview', controller.overview);
router.get('/operators', controller.byOperator);
router.get('/funnels', controller.funnels);

export default router;
