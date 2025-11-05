import { Job } from 'bullmq';

import { FlowRun } from '@prisma/client';

import { logger } from '../../config/logger';

interface FlowJobData {
  flowRunId: string;
  event: string;
  payload: Record<string, unknown>;
}

export const processFlowJob = async (job: Job<FlowJobData>) => {
  logger.info({ jobId: job.id, flowRunId: job.data.flowRunId }, 'Procesando flujo');

  // TODO: cargar definición de flujo, evaluar nodos y disparar mensajes por WhatsApp.
  await job.updateProgress(50);

  const result: Partial<FlowRun> = {
    status: 'COMPLETED',
    completedAt: new Date(),
  };

  return result;
};
