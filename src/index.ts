import app from './app';
import { env } from './config/env';
import { startSqsWorker } from './workers/sqs.worker';

const server = app.listen(env.PORT, () => {
  console.log(`Backend service running on port ${env.PORT}`);
  startSqsWorker();
  console.log(`Backend service successfully started on port ${env.PORT}`);
});

server.on('error', (error: NodeJS.ErrnoException) => {
  console.error(`Failed to start backend service: ${error.message}`);
  process.exit(1);
});
