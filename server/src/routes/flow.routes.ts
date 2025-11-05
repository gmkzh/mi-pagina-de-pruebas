import { Router } from 'express';

import { RoleName } from '@prisma/client';

import { FlowController } from '../controllers/flow.controller';
import { authenticate, authorize } from '../middleware/auth';
import { validateBody } from '../middleware/validation';
import { FlowCreateSchema, FlowToggleSchema, FlowUpdateSchema } from '../schemas/flow.schema';

const router = Router();
const controller = new FlowController();

router.use(authenticate, authorize([RoleName.ADMIN, RoleName.SUPERVISOR]));

router.get('/', controller.list);
router.post('/', validateBody(FlowCreateSchema), controller.create);
router.get('/:id', controller.getById);
router.put('/:id', validateBody(FlowUpdateSchema), controller.update);
router.post('/:id/toggle', validateBody(FlowToggleSchema), controller.update);

export default router;
