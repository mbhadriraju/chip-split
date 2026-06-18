import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { theme } from '@/constants/theme';
import type { Player } from '@/types/game';

interface PlayerRowProps {
  player: Player;
  isCurrentUser?: boolean;
  showChipValue?: boolean;
}

const statusLabels: Record<Player['status'], string> = {
  pending: 'Not paid',
  paid: 'Paid in',
  certified: 'Certified',
};

export function PlayerRow({
  player,
  isCurrentUser = false,
  showChipValue = false,
}: PlayerRowProps) {
  return (
    <View style={[styles.row, isCurrentUser && styles.current]}>
      <View style={styles.left}>
        <Text style={styles.name}>
          {player.name}
          {player.isHost ? ' · Host' : ''}
          {isCurrentUser ? ' · You' : ''}
        </Text>
        <Text style={styles.status}>{statusLabels[player.status]}</Text>
      </View>
      <View style={styles.right}>
        {showChipValue && player.chipValue !== null ? (
          <Text style={styles.chipValue}>
            {new Intl.NumberFormat('en-US', {
              style: 'currency',
              currency: 'USD',
            }).format(player.chipValue)}
          </Text>
        ) : (
          <Text style={styles.buyIn}>
            {new Intl.NumberFormat('en-US', {
              style: 'currency',
              currency: 'USD',
            }).format(player.buyIn)}
          </Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  current: {
    backgroundColor: theme.colors.white,
    marginHorizontal: -theme.spacing.lg,
    paddingHorizontal: theme.spacing.lg,
  },
  left: {
    flex: 1,
    gap: 2,
  },
  right: {
    alignItems: 'flex-end',
  },
  name: {
    ...theme.typography.body,
    color: theme.colors.text,
    fontWeight: '500',
  },
  status: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
    textTransform: 'none',
    letterSpacing: 0,
  },
  buyIn: {
    ...theme.typography.mono,
    color: theme.colors.textSecondary,
    fontVariant: ['tabular-nums'],
  },
  chipValue: {
    ...theme.typography.headline,
    color: theme.colors.text,
    fontVariant: ['tabular-nums'],
  },
});
