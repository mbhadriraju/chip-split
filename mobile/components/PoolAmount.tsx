import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { theme } from '@/constants/theme';

interface PoolAmountProps {
  amount: number;
  label: string;
  accent?: boolean;
}

export function PoolAmount({ amount, label, accent = false }: PoolAmountProps) {
  const formatted = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <Text style={[styles.amount, accent && styles.accent]}>{formatted}</Text>
      <View style={styles.rule} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: theme.spacing.lg,
  },
  label: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.sm,
  },
  amount: {
    ...theme.typography.display,
    color: theme.colors.text,
    fontVariant: ['tabular-nums'],
  },
  accent: {
    color: theme.colors.accent,
  },
  rule: {
    height: 1,
    backgroundColor: theme.colors.grid,
    marginTop: theme.spacing.md,
    width: '100%',
  },
});
