import express from 'express';
import cors from 'cors';
import { testConnection } from './config/database';
import routes from './routes';
import { errorHandler } from './middleware';
import { sendSuccess } from './utils/response';

const host = process.env.HOST ?? 'localhost';
const port = process.env.PORT ? Number(process.env.PORT) : 3000;

const app = express();

// CORS configuration
app.use(
  cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:4200',
    credentials: true,
  })
);

app.use(express.json());

// Routes
app.use('/api', routes);

// Health check with database status
app.get('/health', async (req, res) => {
  const dbConnected = await testConnection();
  sendSuccess(res, {
    status: 'ok',
    database: dbConnected ? 'connected' : 'disconnected',
  });
});

// Error handling middleware (must be last)
app.use(errorHandler);

app.listen(port, host, async () => {
  console.log(`[ ready ] http://${host}:${port}`);
  
  // Test database connection on startup
  const dbConnected = await testConnection();
  if (dbConnected) {
    console.log('[ database ] Connected to PostgreSQL');
  } else {
    console.warn('[ database ] Failed to connect to PostgreSQL');
  }
});
