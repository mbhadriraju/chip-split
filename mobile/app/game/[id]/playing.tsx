import { StyleSheet, Text, View } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Button } from '@/components/Button';
import { Header } from '@/components/Header';
import { PoolAmount } from '@/components/PoolAmount';
import { Screen } from '@/components/Screen';
import { theme } from '@/constants/theme';
import { useGame } from '@/context/GameContext';

export default function PlayingScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { game } = useGame();

  if (!game || game.id !== id) {
    return (
      <Screen>
        <Header title="Game" showBack />
      </Screen>
    );
  }

  return (
    <Screen scroll>
      <Header
        title="Game in progress"
        subtitle="Play in person. Come back when you're ready to settle."
        showBack
      />

      <PoolAmount amount={game.poolTotal} label="Locked in pool" />

      <View style={styles.card}>
        <Text style={styles.cardTitle}>When you're done</Text>
        <Text style={styles.cardBody}>
          Count your chips. Each player certifies their final chip value in the
          app. Payouts are calculated automatically so everyone gets the exact
          amount they earned — no rounding, no side bets to settle later.
        </Text>
      </View>

      <Button
        label="Certify chip values"
        onPress={() => router.push(`/game/${game.id}/certify`)}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.white,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.xxl,
    gap: theme.spacing.sm,
  },
  cardTitle: {
    ...theme.typography.headline,
    color: theme.colors.text,
  },
  cardBody: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
  },
});
