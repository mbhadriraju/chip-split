import type { CreateGameRequest, Game, JoinGameRequest, Player } from '@/types/game';
import { ApiNotImplementedError } from '@/lib/api';

function generateCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 6; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}

function generateId(): string {
  return Math.random().toString(36).slice(2, 10);
}

export function createLocalGame(payload: CreateGameRequest): Game {
  const hostId = generateId();
  const host: Player = {
    id: hostId,
    name: payload.hostName,
    buyIn: payload.buyInAmount,
    chipValue: null,
    status: 'pending',
    isHost: true,
  };

  return {
    id: generateId(),
    code: generateCode(),
    hostName: payload.hostName,
    buyInAmount: payload.buyInAmount,
    poolTotal: payload.buyInAmount * payload.playerCount,
    status: 'waiting',
    players: [host],
  };
}

export function joinLocalGame(game: Game, payload: JoinGameRequest): Game {
  const exists = game.players.some(
    (p) => p.name.toLowerCase() === payload.playerName.toLowerCase(),
  );
  if (exists) return game;

  const player: Player = {
    id: generateId(),
    name: payload.playerName,
    buyIn: game.buyInAmount,
    chipValue: null,
    status: 'pending',
    isHost: false,
  };

  return {
    ...game,
    players: [...game.players, player],
  };
}

export function markPlayerPaid(game: Game, playerId: string): Game {
  const players = game.players.map((p) =>
    p.id === playerId ? { ...p, status: 'paid' as const } : p,
  );
  const allPaid = players.every((p) => p.status === 'paid');
  return {
    ...game,
    players,
    status: allPaid ? 'playing' : 'buy_in',
  };
}

export function certifyPlayerChips(
  game: Game,
  playerId: string,
  chipValue: number,
): Game {
  const players = game.players.map((p) =>
    p.id === playerId
      ? { ...p, chipValue, status: 'certified' as const }
      : p,
  );
  const allCertified = players.every((p) => p.status === 'certified');
  return {
    ...game,
    players,
    status: allCertified ? 'certifying' : game.status,
  };
}

export function getCertifiedTotal(game: Game): number {
  return game.players.reduce((sum, p) => sum + (p.chipValue ?? 0), 0);
}

export function getPayout(player: Player, game: Game): number {
  if (player.chipValue === null) return 0;
  const totalChips = getCertifiedTotal(game);
  if (totalChips === 0) return 0;
  return (player.chipValue / totalChips) * game.poolTotal;
}

export function isApiNotImplemented(error: unknown): boolean {
  return error instanceof ApiNotImplementedError;
}
