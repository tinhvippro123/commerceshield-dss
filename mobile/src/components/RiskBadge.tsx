import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { RiskLevel } from '../types/transaction';

export const RiskBadge: React.FC<{ level: RiskLevel }> = ({ level }) => {
  const palette =
    level === 'High'
      ? { bg: '#fee2e2', fg: '#b91c1c' }
      : level === 'Medium'
        ? { bg: '#fef3c7', fg: '#b45309' }
        : { bg: '#dcfce7', fg: '#15803d' };

  return (
    <View style={[styles.badge, { backgroundColor: palette.bg }]}>
      <Text style={[styles.text, { color: palette.fg }]}>{level}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 999,
  },
  text: {
    fontSize: 12,
    fontWeight: '600',
  },
});
