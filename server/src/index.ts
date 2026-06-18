import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import { gamesRouter } from './routes/games.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT ?? 3001;

app.use(
  cors({
    origin: process.env.CORS_ORIGIN ?? '*',
  }),
);
app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', service: 'chip-split-api' });
});

app.use('/api/games', gamesRouter);

app.use((_req, res) => {
  res.status(404).json({ error: 'Not found' });
});

app.listen(PORT, () => {
  console.log(`Chip Split API listening on http://localhost:${PORT}`);
});
