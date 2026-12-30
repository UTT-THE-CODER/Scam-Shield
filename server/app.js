import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import health from './routes/health.js';
import scan from './routes/scan.js';
import reports from './routes/reports.js';
import { notFound, errorHandler } from './middleware/errors.js';

const app = express();
app.disable('x-powered-by');
if (process.env.VERCEL) app.set('trust proxy', 1); // rate limit by visitor, not by Vercel's proxy
app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173' }));
app.use(express.json({ limit: '32kb' }));
app.use('/api/health', health);
app.use('/api/scan', scan);
app.use('/api/reports', reports);
app.use(notFound);
app.use(errorHandler);

export default app;
