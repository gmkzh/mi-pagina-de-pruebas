import createHttpError from 'http-errors';
import { NextFunction, Request, Response } from 'express';
import { ZodError } from 'zod';

import { logger } from '../config/logger';

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const errorHandler = (err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  if (err instanceof ZodError) {
    const formatted = err.flatten();
    return res.status(400).json({ message: 'Datos inválidos', errors: formatted.fieldErrors });
  }

  if (createHttpError.isHttpError(err)) {
    return res.status(err.statusCode).json({ message: err.message, details: err });
  }

  logger.error(err, 'Error inesperado');
  return res.status(500).json({ message: 'Error interno del servidor' });
};
