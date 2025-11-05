import { RoleName } from '@prisma/client';

declare global {
  namespace Express {
    interface UserPayload {
      id: string;
      email: string;
      role: RoleName;
      tenantId?: string;
    }

    interface Request {
      user?: UserPayload;
    }
  }
}

export {};
