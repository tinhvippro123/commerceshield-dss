import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MobileHeader } from '../components/MobileHeader';

export const ReplayScreen: React.FC = () => {
  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <MobileHeader subtitle="Batch replay" />
      <View style={styles.card}>
        <Text style={styles.text}>
          Replay scaffold ready. Implement Start / Pause / Reset controls,
          speed selector (1x / 5x / 10x), simulated latency &amp; alert load
          metrics, and stream timeline per Trello checklist.
        </Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  text: {
    fontSize: 14,
    color: '#334155',
    lineHeight: 20,
  },
});
