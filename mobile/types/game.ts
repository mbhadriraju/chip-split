export type GameStatus =
  | 'waiting'
  | 'buy_in'
  | 'playing'
  | 'certifying'
  | 'settled';

export type PlayerStatus = 'pending' | 'paid' | 'certified';

export interface Player {
  id: string;
  name: string;
  buyIn: number;
  chipValue: number | null;
  status: PlayerStatus;
  isHost: boolean;
}

export interface Game {
  id: string;
  code: string;
  hostName: string;
  buyInAmount: number;
  poolTotal: number;
  status: GameStatus;
  players: Player[];
}

export interface CreateGameRequest {
  hostName: string;
  buyInAmount: number;
  playerCount: number;
}

export interface JoinGameRequest {
  code: string;
  playerName: string;
}

export interface CertifyRequest {
  playerId: string;
  chipValue: number;
}

export interface ApiError {
  error: string;
  message?: string;
}
