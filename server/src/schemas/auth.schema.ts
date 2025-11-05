import { RoleName } from '@prisma/client';
import { z } from 'zod';

export const SignUpSchema = z.object({
  tenantName: z.string().min(2),
  fullName: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(8),
  role: z.nativeEnum(RoleName).default(RoleName.ADMIN),
});

export const SignInSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

export const TokenRefreshSchema = z.object({
  refreshToken: z.string().min(1),
});
