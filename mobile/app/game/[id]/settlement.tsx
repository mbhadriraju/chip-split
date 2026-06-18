import { useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Button } from '@/components/Button';
import { Header } from '@/components/Header';
import { PoolAmount } from '@/components/PoolAmount';
import { Screen } from '@/components/Screen';
import { theme } from '@/constants/theme';
import { useGame } from '@/context/GameContext';
import { settleGame } from '@/lib/api';
import { getPayout, isApiNotImplemented } from '@/lib/demo';
import type { Player } from '@/types/game';

export default function SettlementScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { game, currentPlayer, setGame } = useGame();
  const [loading, setLoading] = useState(false);
  const [settled, setSettled] = useState(false);

  if (!game || game.id !== id) {
    return (
      <Screen>
        <Header title="Settlement" showBack />
      </Screen>
    );
  }

  const myPayout = currentPlayer ? getPayout(currentPlayer, game) : 0;
  const myNet = currentPlayer ? myPayout - currentPlayer.buyIn : 0;

  const handleSettle = async () => {
    setLoading(true);
    try {
      const updated = await settleGame(game.id);
      setGame(updated);
      setSettled(true);
    } catch (error) {
      if (isApiNotImplemented(error)) {
        setSettled(true);
      } else {
        Alert.alert('Settlement failed', String(error));
      }
    }
    setLoading(false);
  };

  return (
    <Screen scroll>
      <Header
        title="Settlement"
        subtitle={
          settled
            ? 'Payouts sent to each player'
            : 'Review payouts before distributing'
        }
        showBack
      />

      <PoolAmount amount={game.poolTotal} label="Total distributed" accent />

      {currentPlayer ? (
        <View style={styles.myPayout}>
          <Text style={styles.myPayoutLabel}>Your payout</Text>
          <Text style={styles.myPayoutAmount}>
            {new Intl.NumberFormat('en-US', {
              style: 'currency',
              currency: 'USD',
            }).format(myPayout)}
          </Text>
          <Text style={styles.myNet}>
            {myNet >= 0 ? '+' : ''}
            {new Intl.NumberFormat('en-US', {
              style: 'currency',
              currency: 'USD',
            }).format(myNet)}{' '}
            net
          </Text>
        </View>
      ) : null}

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>All players</Text>
        {game.players.map((player) => (
          <PayoutRow key={player.id} player={player} game={game} />
        ))}
      </View>

      {!settled ? (
        <Button
          label="Distribute payouts"
          onPress={handleSettle}
          loading={loading}
        />
      ) : (
        <View style={styles.doneBlock}>
          <Text style={styles.doneText}>Settlement complete</Text>
          <Button label="Done" onPress={() => router.replace('/')} />
        </View>
      )}
    </Screen>
  );
}

function PayoutRow({ player, game }: { player: Player; game: { poolTotal: number; players: Player[] } }) {
  const payout = getPayout(player, game as Parameters<typeof getPayout>[1]);
  const net = payout - player.buyIn;

  return (
    <View style={styles.row}>
      <View>
        <Text style={styles.name}>{player.name}</Text>
        <Text style={styles.chips}>
          {player.chipValue !== null
            ? new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency: 'USD',
              }).format(player.chipValue)
            : '—'}{' '}
          in chips
        </Text>
      </View>
      <View style={styles.payoutCol}>
        <Text style={styles.payout}>
          {new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
          }).format(payout)}
        </Text>
        <Text style={[styles.net, net >= 0 ? styles.positive : styles.negative]}>
          {net >= 0 ? '+' : ''}
          {new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
          }).format(net)}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  myPayout: {
    marginBottom: theme.spacing.xl,
    paddingBottom: theme.spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.grid,
  },
  myPayoutLabel: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
  },
  myPayoutAmount: {
    ...theme.typography.display,
    fontSize: 48,
    color: theme.colors.accent,
    fontVariant: ['tabular-nums'],
  },
  myNet: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
    marginTop: theme.spacing.xs,
  },
  section: {
    marginBottom: theme.spacing.xxl,
  },
  sectionTitle: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.sm,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  name: {
    ...theme.typography.body,
    color: theme.colors.text,
    fontWeight: '500',
  },
  chips: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
    textTransform: 'none',
    letterSpacing: 0,
  },
  payoutCol: {
    alignItems: 'flex-end',
  },
  payout: {
    ...theme.typography.headline,
    color: theme.colors.text,
    fontVariant: ['tabular-nums'],
  },
  net: {
    ...theme.typography.caption,
    textTransform: 'none',
    letterSpacing: 0,
  },
  positive: {
    color: theme.colors.success,
  },
  negative: {
    color: theme.colors.accent,
  },
  doneBlock: {
    gap: theme.spacing.md,
  },
  doneText: {
    ...theme.typography.body,
    color: theme.colors.success,
    fontWeight: '500',
    textAlign: 'center',
  },
});
