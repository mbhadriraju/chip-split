import { useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Button } from '@/components/Button';
import { Header } from '@/components/Header';
import { PoolAmount } from '@/components/PoolAmount';
import { Screen } from '@/components/Screen';
import { theme } from '@/constants/theme';
import { useGame } from '@/context/GameContext';
import { submitBuyIn } from '@/lib/api';
import { isApiNotImplemented, markPlayerPaid } from '@/lib/demo';

export default function BuyInScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { game, currentPlayer, setGame } = useGame();
  const [loading, setLoading] = useState(false);

  if (!game || !currentPlayer || game.id !== id) {
    return (
      <Screen>
        <Header title="Buy-in" showBack />
      </Screen>
    );
  }

  const handlePay = async () => {
    setLoading(true);
    try {
      const updated = await submitBuyIn(game.id, currentPlayer.id);
      setGame(updated);
    } catch (error) {
      if (isApiNotImplemented(error)) {
        setGame(markPlayerPaid(game, currentPlayer.id));
      } else {
        Alert.alert('Payment failed', String(error));
        setLoading(false);
        return;
      }
    }
    setLoading(false);
    router.back();
  };

  return (
    <Screen scroll>
      <Header
        title="Pay buy-in"
        subtitle="Funds go into the shared prize pool"
        showBack
      />

      <PoolAmount amount={game.buyInAmount} label="Your buy-in" accent />

      <View style={styles.details}>
        <DetailRow label="Payment method" value="Card via Stripe" />
        <DetailRow label="Destination" value="Shared prize pool" />
        <DetailRow
          label="Pool after payment"
          value={new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
          }).format(
            game.poolTotal -
              game.players.filter((p) => p.status !== 'pending').length *
                game.buyInAmount +
              game.buyInAmount,
          )}
        />
      </View>

      <Text style={styles.note}>
        Stripe integration will process the payment on the server. For now,
        confirming simulates a successful buy-in.
      </Text>

      <Button label="Confirm payment" onPress={handlePay} loading={loading} />
    </Screen>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.row}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={styles.rowValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  details: {
    marginBottom: theme.spacing.xl,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  rowLabel: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
  },
  rowValue: {
    ...theme.typography.body,
    color: theme.colors.text,
    fontWeight: '500',
  },
  note: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
    textTransform: 'none',
    letterSpacing: 0,
    marginBottom: theme.spacing.xl,
    lineHeight: 20,
  },
});
