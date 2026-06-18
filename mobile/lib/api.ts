import Constants from 'expo-constants';
import { Platform } from 'react-native';
import type {
  ApiError,
  CertifyRequest,
  CreateGameRequest,
  Game,
  JoinGameRequest,
} from '@/types/game';

function getBaseUrl(): string {
  const configured = Constants.expoConfig?.extra?.apiUrl as string | undefined;
  if (configured) {
    if (Platform.OS === 'android' && configured.includes('localhost')) {
      return configured.replace('localhost', '10.0.2.2');
    }
    return configured;
  }
  return Platform.OS === 'android'
    ? 'http://10.0.2.2:3001'
    : 'http://localhost:3001';
}

export const API_BASE_URL = getBaseUrl();

export class ApiNotImplementedError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ApiNotImplementedError';
  }
}

async function request<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const url = `${API_BASE_URL}${path}`;
  const response = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    const err = data as ApiError;
    if (response.status === 501) {
      throw new ApiNotImplementedError(
        err.message ?? err.error ?? 'Not implemented',
      );
    }
    throw new Error(err.message ?? err.error ?? 'Request failed');
  }

  return data as T;
}

export async function checkHealth(): Promise<{ status: string; service: string }> {
  return request('/health');
}

export async function createGame(payload: CreateGameRequest): Promise<Game> {
  return request('/api/games', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function joinGame(payload: JoinGameRequest): Promise<Game> {
  return request('/api/games/join', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function getGame(gameId: string): Promise<Game> {
  return request(`/api/games/${gameId}`);
}

export async function submitBuyIn(gameId: string, playerId: string): Promise<Game> {
  return request(`/api/games/${gameId}/buy-in`, {
    method: 'POST',
    body: JSON.stringify({ playerId }),
  });
}

export async function certifyChips(
  gameId: string,
  payload: CertifyRequest,
): Promise<Game> {
  return request(`/api/games/${gameId}/certify`, {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function settleGame(gameId: string): Promise<Game> {
  return request(`/api/games/${gameId}/settle`, {
    method: 'POST',
    body: JSON.stringify({}),
  });
}
