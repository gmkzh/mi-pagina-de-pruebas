import { Router } from 'express';

import { WebhookController } from '../controllers/webhook.controller';
import { validateBody, validateQuery } from '../middleware/validation';
import { WebhookMessageSchema, WebhookVerificationSchema } from '../schemas/conversation.schema';

const router = Router();
const controller = new WebhookController();

router.get('/whatsapp', validateQuery(WebhookVerificationSchema), controller.verifyWhatsApp);
router.post('/whatsapp', validateBody(WebhookMessageSchema), controller.handleWhatsApp);

export default router;
