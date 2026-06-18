import { StyleSheet, Text, View } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Button } from '@/components/Button';
import { Header } from '@/components/Header';
import { PlayerRow } from '@/components/PlayerRow';
import { PoolAmount } from '@/components/PoolAmount';
import { Screen } from '@/components/Screen';
import { theme } from '@/constants/theme';
import { useGame } from '@/context/GameContext';

export default function LobbyScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { game, currentPlayer } = useGame();

  if (!game || game.id !== id) {
    return (
      <Screen>
        <Header title="Game not found" showBack />
        <Text style={styles.error}>Return home and create or join a game.</Text>
      </Screen>
    );
  }

  const paidCount = game.players.filter((p) => p.status !== 'pending').length;
  const allPaid = paidCount === game.players.length && game.players.length > 0;

  return (
    <Screen scroll>
      <Header
        title="Lobby"
        subtitle={`Code ${game.code} · Share with players`}
        showBack
      />

      <PoolAmount amount={game.poolTotal} label="Prize pool" accent />

      <View style={styles.codeBlock}>
        <Text style={styles.codeLabel}>Game code</Text>
        <Text style={styles.code}>{game.code}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          Players · {game.players.length} joined
        </Text>
        {game.players.map((player) => (
          <PlayerRow
            key={player.id}
            player={player}
            isCurrentUser={player.id === currentPlayer?.id}
          />
        ))}
      </View>

      <View style={styles.buyInInfo}>
        <Text style={styles.buyInLabel}>Buy-in each</Text>
        <Text style={styles.buyInAmount}>
          {new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
          }).format(game.buyInAmount)}
        </Text>
      </View>

      <View style={styles.actions}>
        {!allPaid ? (
          <Button
            label={
              currentPlayer?.status === 'pending'
                ? 'Pay buy-in'
                : 'Waiting for payments'
            }
            onPress={() => router.push(`/game/${game.id}/buy-in`)}
            disabled={currentPlayer?.status !== 'pending'}
          />
        ) : (
          <Button
            label="Start game"
            onPress={() => router.push(`/game/${game.id}/playing`)}
          />
        )}
        {paidCount > 0 && !allPaid ? (
          <Text style={styles.progress}>
            {paidCount} of {game.players.length} paid
          </Text>
        ) : null}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  error: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
  },
  codeBlock: {
    marginBottom: theme.spacing.xl,
    paddingVertical: theme.spacing.md,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: theme.colors.border,
  },
  codeLabel: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.xs,
  },
  code: {
    ...theme.typography.display,
    fontSize: 40,
    letterSpacing: 8,
    color: theme.colors.text,
  },
  section: {
    marginBottom: theme.spacing.xl,
  },
  sectionTitle: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.sm,
  },
  buyInInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: theme.spacing.xl,
    paddingTop: theme.spacing.md,
    borderTopWidth: 1,
    borderTopColor: theme.colors.grid,
  },
  buyInLabel: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
  },
  buyInAmount: {
    ...theme.typography.headline,
    color: theme.colors.text,
    fontVariant: ['tabular-nums'],
  },
  actions: {
    gap: theme.spacing.sm,
  },
  progress: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
    textAlign: 'center',
    textTransform: 'none',
    letterSpacing: 0,
  },
});
