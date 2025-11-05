import http from 'http';

import app from './app';
import { env } from './config/env';
import { logger } from './config/logger';
import { initQueues } from './jobs/queue';

const port = env.PORT;

const server = http.createServer(app);

server.listen(port, async () => {
  logger.info(`API escuchando en puerto ${port}`);
  await initQueues();
});

const gracefulShutdown = (signal: string) => {
  logger.warn(`${signal} recibido. Cerrando servidor...`);
  server.close(() => {
    logger.info('Servidor cerrado correctamente');
    process.exit(0);
  });
};

['SIGTERM', 'SIGINT'].forEach((signal) => {
  process.on(signal, () => gracefulShutdown(signal));
});
