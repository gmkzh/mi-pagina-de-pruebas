import { Router } from 'express';

import { RoleName } from '@prisma/client';

import { LeadController } from '../controllers/lead.controller';
import { authenticate, authorize } from '../middleware/auth';
import { validateBody, validateQuery } from '../middleware/validation';
import { LeadAssignSchema, LeadCreateSchema, LeadQuerySchema, LeadUpdateSchema } from '../schemas/lead.schema';

const router = Router();
const controller = new LeadController();

router.use(authenticate);

router.get('/', validateQuery(LeadQuerySchema), controller.list);
router.post('/', authorize([RoleName.ADMIN, RoleName.SUPERVISOR, RoleName.OPERATOR]), validateBody(LeadCreateSchema), controller.create);
router.get('/:id', controller.getById);
router.put('/:id', authorize([RoleName.ADMIN, RoleName.SUPERVISOR]), validateBody(LeadUpdateSchema), controller.update);
router.post('/:id/assign', authorize([RoleName.ADMIN, RoleName.SUPERVISOR]), validateBody(LeadAssignSchema), controller.assign);

export default router;
