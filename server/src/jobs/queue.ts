import { Queue, Worker } from 'bullmq';
import IORedis from 'ioredis';

import { env } from '../config/env';
import { logger } from '../config/logger';
import { processFlowJob } from './workers/flow-processor';

let connection: IORedis | null = null;

export const queues: Record<string, Queue> = {};

export const initQueues = async () => {
  if (connection) {
    return;
  }

  connection = new IORedis(env.REDIS_URL);

  queues.flow = new Queue('flow', { connection });

  new Worker('flow', processFlowJob, {
    connection,
    concurrency: 5,
  }).on('error', (error) => logger.error(error, 'Error en worker de flujos'));

  logger.info('Colas inicializadas');
};
