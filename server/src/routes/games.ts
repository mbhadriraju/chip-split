import { Router } from 'express';

export const gamesRouter = Router();

// POST /api/games — create a new prize pool game
gamesRouter.post('/', (_req, res) => {
  res.status(501).json({
    error: 'Not implemented',
    message: 'Game creation will be implemented here.',
  });
});

// POST /api/games/join — join an existing game by code
gamesRouter.post('/join', (_req, res) => {
  res.status(501).json({
    error: 'Not implemented',
    message: 'Join game will be implemented here.',
  });
});

// GET /api/games/:id — fetch game state
gamesRouter.get('/:id', (_req, res) => {
  res.status(501).json({
    error: 'Not implemented',
    message: 'Fetch game will be implemented here.',
  });
});

// POST /api/games/:id/buy-in — submit buy-in payment
gamesRouter.post('/:id/buy-in', (_req, res) => {
  res.status(501).json({
    error: 'Not implemented',
    message: 'Buy-in payment will be implemented here.',
  });
});

// POST /api/games/:id/certify — certify chip count
gamesRouter.post('/:id/certify', (_req, res) => {
  res.status(501).json({
    error: 'Not implemented',
    message: 'Chip certification will be implemented here.',
  });
});

// POST /api/games/:id/settle — distribute payouts
gamesRouter.post('/:id/settle', (_req, res) => {
  res.status(501).json({
    error: 'Not implemented',
    message: 'Settlement will be implemented here.',
  });
});
