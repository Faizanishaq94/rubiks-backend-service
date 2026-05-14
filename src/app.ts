import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { env } from './config/env';
import jobRoutes from './routes/job.routes';
import healthRoutes from './routes/health.routes';
import { errorMiddleware } from './middleware/error.middleware';
import { requestIdMiddleware } from './middleware/requestId.middleware';

const app = express();

app.use(express.json());
app.use(helmet());
app.use(cors({ origin: env.CORS_ORIGINS, credentials: true }));
app.use(requestIdMiddleware);

app.use('/health', healthRoutes);

app.use('/jobs', jobRoutes);

app.use(errorMiddleware);

export default app;
