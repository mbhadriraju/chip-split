import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { theme } from '@/constants/theme';

interface StatusBadgeProps {
  connected: boolean;
}

export function ApiStatus({ connected }: StatusBadgeProps) {
  return (
    <View style={styles.container}>
      <View style={[styles.dot, connected ? styles.connected : styles.disconnected]} />
      <Text style={styles.label}>
        {connected ? 'Connected to server' : 'Server offline — using local mode'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
    paddingVertical: theme.spacing.sm,
  },
  dot: {
    width: 6,
    height: 6,
  },
  connected: {
    backgroundColor: theme.colors.success,
  },
  disconnected: {
    backgroundColor: theme.colors.warning,
  },
  label: {
    ...theme.typography.caption,
    color: theme.colors.textSecondary,
    textTransform: 'none',
    letterSpacing: 0,
  },
});
