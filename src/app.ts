import express, { Application } from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import routes from './app/routes';
import globalErrorHandler from './app/shared/globalErrorHandler';
import notFound from './app/middlewares/notFound';

const app: Application = express();

app.use(cors({ origin: process.env.CLIENT_URL || '*', credentials: true }));
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/api/v1/health', (_req, res) => {
  res.status(200).json({ success: true, message: 'PMS API is healthy' });
});

app.use('/api/v1', routes);

// Must be registered LAST, in this order.
app.use(notFound);
app.use(globalErrorHandler);

export default app;
