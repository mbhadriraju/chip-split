import { useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Button } from '@/components/Button';
import { Header } from '@/components/Header';
import { Input } from '@/components/Input';
import { PlayerRow } from '@/components/PlayerRow';
import { PoolAmount } from '@/components/PoolAmount';
import { Screen } from '@/components/Screen';
import { theme } from '@/constants/theme';
import { useGame } from '@/context/GameContext';
import { certifyChips } from '@/lib/api';
import {
  certifyPlayerChips,
  getCertifiedTotal,
  isApiNotImplemented,
} from '@/lib/demo';

export default function CertifyScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { game, currentPlayer, setGame } = useGame();
  const [chipValue, setChipValue] = useState('');
  const [loading, setLoading] = useState(false);

  if (!game || game.id !== id) {
    return (
      <Screen>
        <Header title="Certify" showBack />
      </Screen>
    );
  }

  const certifiedTotal = getCertifiedTotal(game);
  const poolMatches = certifiedTotal === game.poolTotal;
  const allCertified = game.players.every((p) => p.status === 'certified');
  const remaining = game.poolTotal - certifiedTotal;

  const handleCertify = async () => {
    if (!currentPlayer) return;

    const value = parseFloat(chipValue);
    if (Number.isNaN(value) || value < 0) {
      Alert.alert('Enter a valid chip value');
      return;
    }

    setLoading(true);
    try {
      const updated = await certifyChips(game.id, {
        playerId: currentPlayer.id,
        chipValue: value,
      });
      setGame(updated);
    } catch (error) {
      if (isApiNotImplemented(error)) {
        setGame(certifyPlayerChips(game, currentPlayer.id, value));
      } else {
        Alert.alert('Could not certify', String(error));
        setLoading(false);
        return;
      }
    }
    setLoading(false);
    setChipValue('');
  };

  return (
    <Screen scroll>
      <Header
        title="Certify chips"
        subtitle="Each player confirms their final chip value"
        showBack
      />

      <View style={styles.totals}>
        <View style={styles.totalCol}>
          <Text style={styles.totalLabel}>Certified</Text>
          <Text style={styles.totalValue}>
            {new Intl.NumberFormat('en-US', {
              style: 'currency',
              currency: 'USD',
            }).format(certifiedTotal)}
          </Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.totalCol}>
          <Text style={styles.totalLabel}>Pool</Text>
          <Text style={[styles.totalValue, styles.poolValue]}>
            {new Intl.NumberFormat('en-US', {
              style: 'currency',
              currency: 'USD',
            }).format(game.poolTotal)}
          </Text>
        </View>
      </View>

      {!poolMatches && certifiedTotal > 0 ? (
        <Text style={styles.remaining}>
          {remaining > 0
            ? `${new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(remaining)} unaccounted for`
            : `${new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(Math.abs(remaining))} over the pool total`}
        </Text>
      ) : null}

      {poolMatches && allCertified ? (
        <View style={styles.validated}>
          <Text style={styles.validatedText}>
            All chip values sum to the pool total
          </Text>
        </View>
      ) : null}

      {currentPlayer?.status !== 'certified' ? (
        <View style={styles.form}>
          <Input
            label="Your chip value"
            value={chipValue}
            onChangeText={setChipValue}
            keyboardType="decimal-pad"
            placeholder="0.00"
          />
          <Button
            label="Certify"
            onPress={handleCertify}
            loading={loading}
          />
        </View>
      ) : (
        <Text style={styles.done}>You have certified your chips.</Text>
      )}

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Players</Text>
        {game.players.map((player) => (
          <PlayerRow
            key={player.id}
            player={player}
            isCurrentUser={player.id === currentPlayer?.id}
            showChipValue
          />
        ))}
      </View>

      {poolMatches && allCertified ? (
        <Button
          label="View settlement"
          onPress={() => router.push(`/game/${game.id}/settlement`)}
        />
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  totals: {
    flexDirection: 'row',
    marginBottom: theme.spacing.lg,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: theme.colors.grid,
    paddingVertical: theme.spacing.lg,
  },
  totalCol: {
    flex: 1,
  },
  divider: {
    width: 1,
    backgroundColor: theme.colors.grid,
    marginHorizontal: theme.spacing.lg,
  },
  totalLabel: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.xs,
  },
  totalValue: {
    ...theme.typography.display,
    fontSize: 32,
    color: theme.colors.text,
    fontVariant: ['tabular-nums'],
  },
  poolValue: {
    color: theme.colors.accent,
  },
  remaining: {
    ...theme.typography.body,
    color: theme.colors.warning,
    marginBottom: theme.spacing.lg,
  },
  validated: {
    backgroundColor: theme.colors.white,
    borderWidth: 1,
    borderColor: theme.colors.success,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.lg,
  },
  validatedText: {
    ...theme.typography.body,
    color: theme.colors.success,
    fontWeight: '500',
  },
  form: {
    gap: theme.spacing.md,
    marginBottom: theme.spacing.xl,
  },
  done: {
    ...theme.typography.body,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.xl,
  },
  section: {
    marginBottom: theme.spacing.xl,
  },
  sectionTitle: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.sm,
  },
});
