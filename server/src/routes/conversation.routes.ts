import { Router } from 'express';

import { RoleName } from '@prisma/client';

import { ConversationController } from '../controllers/conversation.controller';
import { authenticate, authorize } from '../middleware/auth';
import { validateBody } from '../middleware/validation';
import {
  ConversationAssignSchema,
  ConversationInternalNoteSchema,
  ConversationMessageSchema,
} from '../schemas/conversation.schema';

const router = Router();
const controller = new ConversationController();

router.use(authenticate);

router.get('/', controller.list);
router.get('/:id', controller.getById);
router.post('/:id/messages', validateBody(ConversationMessageSchema), controller.sendMessage);
router.post('/:id/internal-notes', validateBody(ConversationInternalNoteSchema), controller.addInternalNote);
router.post('/:id/assign', authorize([RoleName.ADMIN, RoleName.SUPERVISOR]), validateBody(ConversationAssignSchema), controller.assign);

export default router;
