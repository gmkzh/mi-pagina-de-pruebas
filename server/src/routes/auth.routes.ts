import { Router } from 'express';

import { authenticate } from '../middleware/auth';
import { validateBody } from '../middleware/validation';
import { AuthController } from '../controllers/auth.controller';
import { SignInSchema, SignUpSchema, TokenRefreshSchema } from '../schemas/auth.schema';

const router = Router();
const controller = new AuthController();

router.post('/signup', validateBody(SignUpSchema), controller.signUp);
router.post('/signin', validateBody(SignInSchema), controller.signIn);
router.post('/refresh', validateBody(TokenRefreshSchema), controller.refreshToken);
router.post('/signout', authenticate, controller.signOut);

export default router;
