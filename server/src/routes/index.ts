import { Router } from 'express';

import authRoutes from './auth.routes';
import analyticsRoutes from './analytics.routes';
import conversationRoutes from './conversation.routes';
import flowRoutes from './flow.routes';
import leadRoutes from './lead.routes';
import webhookRoutes from './webhook.routes';

const router = Router();

router.use('/auth', authRoutes);
router.use('/leads', leadRoutes);
router.use('/conversations', conversationRoutes);
router.use('/analytics', analyticsRoutes);
router.use('/flows', flowRoutes);
router.use('/webhooks', webhookRoutes);

export default router;
