import cors from 'cors';
import express from 'express';
import swaggerUi from 'swagger-ui-express';
import openApiDocument from './config/openapi.js';
import envelope from './middleware/envelope.js';
import errorHandler from './middleware/errorHandler.js';
import requestLogger from './middleware/requestLogger.js';
import sanitizeRequest from './middleware/sanitizeRequest.js';
import healthRoutes from './routes/health.routes.js';
import authRoutes from './routes/auth.routes.js';
import adminRoutes from './routes/admin.routes.js';
import quizRoutes from './routes/quiz.routes.js';
import scoreRoutes from './routes/score.routes.js';
import leaderboardRoutes from './routes/leaderboard.routes.js';

const app = express();

app.use(cors());
app.use(express.json());
app.use(envelope);
app.use(sanitizeRequest);
app.use(requestLogger);

app.get('/', (_req, res) => {
  res.success({ message: 'API running' });
});

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(openApiDocument, {
  explorer: true,
}));

app.use('/api', healthRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/quiz', quizRoutes);
app.use('/api/scores', scoreRoutes);
app.use('/api/leaderboard', leaderboardRoutes);

app.use((_req, res) => {
  res.fail('Not found', 404);
});

app.use(errorHandler);

export default app;
