import pino from 'pino';
import pretty from 'pino-pretty';

import { env } from './env';

const isDev = env.NODE_ENV !== 'production';

export const logger = pino(
  isDev
    ? {
        transport: {
          target: 'pino-pretty',
          options: {
            colorize: true,
            translateTime: 'HH:MM:ss.l',
          },
        },
      }
    : undefined,
);

export const stream = pretty({
  colorize: true,
  translateTime: 'HH:MM:ss.l',
});
