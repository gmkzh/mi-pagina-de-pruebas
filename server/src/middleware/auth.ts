import createHttpError from 'http-errors';
import { NextFunction, Request, Response } from 'express';

import { RoleName } from '@prisma/client';

import { prisma } from '../config/prisma';
import { verifyAccessToken } from '../utils/jwt';

export const authenticate = async (req: Request, _res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return next(createHttpError(401, 'Token no proporcionado'));
  }

  const token = authHeader.split(' ')[1];

  try {
    const payload = verifyAccessToken(token);
    const user = await prisma.user.findUnique({
      where: { id: payload.sub },
      include: { tenant: true },
    });

    if (!user || !user.active) {
      return next(createHttpError(401, 'Usuario no autorizado'));
    }

    req.user = {
      id: user.id,
      email: user.email,
      role: user.role,
      tenantId: user.tenantId ?? undefined,
    };

    next();
  } catch (error) {
    next(createHttpError(401, 'Token inválido', { error }));
  }
};

export const authorize = (roles: RoleName[]) =>
  (req: Request, _res: Response, next: NextFunction) => {
    if (!req.user) {
      return next(createHttpError(401, 'No autenticado'));
    }

    if (!roles.includes(req.user.role)) {
      return next(createHttpError(403, 'No tienes permisos para esta acción'));
    }

    next();
  };
