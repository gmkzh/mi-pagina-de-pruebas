import { Response } from 'express';

export interface ApiResponse<T> {
  data: T;
  meta?: Record<string, unknown>;
}

export const sendResponse = <T>(res: Response, payload: ApiResponse<T>, status = 200) =>
  res.status(status).json(payload);
