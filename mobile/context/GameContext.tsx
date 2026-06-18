import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import type { Game, Player } from '@/types/game';

interface GameContextValue {
  game: Game | null;
  currentPlayer: Player | null;
  setGame: (game: Game | null) => void;
  setCurrentPlayerId: (id: string) => void;
  updatePlayer: (playerId: string, updates: Partial<Player>) => void;
}

const GameContext = createContext<GameContextValue | null>(null);

export function GameProvider({ children }: { children: React.ReactNode }) {
  const [game, setGame] = useState<Game | null>(null);
  const [currentPlayerId, setCurrentPlayerId] = useState<string | null>(null);

  const updatePlayer = useCallback((playerId: string, updates: Partial<Player>) => {
    setGame((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        players: prev.players.map((p) =>
          p.id === playerId ? { ...p, ...updates } : p,
        ),
      };
    });
  }, []);

  const currentPlayer = useMemo(() => {
    if (!game || !currentPlayerId) return null;
    return game.players.find((p) => p.id === currentPlayerId) ?? null;
  }, [game, currentPlayerId]);

  const value = useMemo(
    () => ({
      game,
      currentPlayer,
      setGame,
      setCurrentPlayerId,
      updatePlayer,
    }),
    [game, currentPlayer, updatePlayer],
  );

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

export function useGame() {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame must be used within GameProvider');
  return ctx;
}
