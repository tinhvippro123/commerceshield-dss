import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export const ScoreHeaderCard: React.FC<{ score: number }> = ({ score }) => {
  const clamped = Math.min(100, Math.max(0, score));
  return (
    <View style={styles.card}>
      <Text style={styles.label}>Risk score</Text>
      <View style={styles.row}>
        <Text style={styles.scoreText}>{score} / 100</Text>
        <View style={styles.track}>
          <View style={[styles.fill, { width: `${clamped}%` }]} />
        </View>
      </View>
      <Text style={styles.caption}>Illustrative score; not a verdict</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#eff6ff',
    borderRadius: 12,
    padding: 14,
    marginVertical: 10,
  },
  label: {
    fontSize: 13,
    color: '#475569',
    fontWeight: '500',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    marginVertical: 6,
  },
  scoreText: {
    fontSize: 28,
    fontWeight: '800',
    color: '#1d4ed8',
  },
  track: {
    flex: 1,
    height: 8,
    backgroundColor: '#dbeafe',
    borderRadius: 999,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    backgroundColor: '#1d4ed8',
    borderRadius: 999,
  },
  caption: {
    fontSize: 12,
    color: '#64748b',
  },
});
