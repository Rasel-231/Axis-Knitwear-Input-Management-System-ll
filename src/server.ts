import { createServer } from 'http';
import app from './app';
import config from './config';
import prisma from './config/db';
import { initSocket } from './socket';

async function bootstrap(): Promise<void> {
  await prisma.$connect();
  // eslint-disable-next-line no-console
  console.log('✅ Database connected');

  const httpServer = createServer(app);
  initSocket(httpServer);

  httpServer.listen(config.port, () => {
    // eslint-disable-next-line no-console
    console.log(`🚀 PMS server running on port ${config.port}`);
  });
}

bootstrap().catch((error) => {
  // eslint-disable-next-line no-console
  console.error('Failed to start server:', error);
  process.exit(1);
});
