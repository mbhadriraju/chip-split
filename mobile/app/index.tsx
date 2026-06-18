import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { ApiStatus } from '@/components/ApiStatus';
import { Button } from '@/components/Button';
import { Header } from '@/components/Header';
import { Screen } from '@/components/Screen';
import { theme } from '@/constants/theme';
import { checkHealth } from '@/lib/api';

export default function HomeScreen() {
  const router = useRouter();
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    checkHealth()
      .then(() => setConnected(true))
      .catch(() => setConnected(false));
  }, []);

  return (
    <Screen scroll>
      <Header
        title="Chip Split"
        subtitle="Split the pot exactly. No rounding, no IOUs."
      />

      <View style={styles.hero}>
        <Text style={styles.heroText}>
          Pool buy-ins digitally, play in person, then certify chip values and
          get paid back to the cent.
        </Text>
      </View>

      <View style={styles.steps}>
        <Step number="01" text="Create a pool or join with a code" />
        <Step number="02" text="Everyone pays their buy-in" />
        <Step number="03" text="Play your game" />
        <Step number="04" text="Certify chip counts and settle" />
      </View>

      <View style={styles.actions}>
        <Button label="Create game" onPress={() => router.push('/create')} />
        <Button
          label="Join game"
          variant="secondary"
          onPress={() => router.push('/join')}
        />
      </View>

      <ApiStatus connected={connected} />
    </Screen>
  );
}

function Step({ number, text }: { number: string; text: string }) {
  return (
    <View style={styles.step}>
      <Text style={styles.stepNumber}>{number}</Text>
      <Text style={styles.stepText}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: {
    marginBottom: theme.spacing.xl,
  },
  heroText: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
    maxWidth: 320,
  },
  steps: {
    gap: theme.spacing.md,
    marginBottom: theme.spacing.xxl,
  },
  step: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: theme.spacing.md,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
    paddingTop: theme.spacing.md,
  },
  stepNumber: {
    ...theme.typography.mono,
    color: theme.colors.accent,
    width: 32,
  },
  stepText: {
    ...theme.typography.body,
    color: theme.colors.text,
    flex: 1,
  },
  actions: {
    gap: theme.spacing.sm,
    marginBottom: theme.spacing.lg,
  },
});
