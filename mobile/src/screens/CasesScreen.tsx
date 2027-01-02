import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useApp } from '../context/AppContext';
import { MobileHeader } from '../components/MobileHeader';

export const CasesScreen: React.FC = () => {
  const { transactions } = useApp();

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <MobileHeader subtitle="Cases explorer" />
      <View style={styles.card}>
        <Text style={styles.text}>
          Cases scaffold ready ({transactions.length} records). Add search bar,
          horizontal filter chips (High / Medium / Low / Missing identity /
          Reviewed), and FlatList navigation to Case Review.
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
