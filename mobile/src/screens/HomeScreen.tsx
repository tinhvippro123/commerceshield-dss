import React from 'react';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useApp } from '../context/AppContext';
import { MobileHeader } from '../components/MobileHeader';
import { RiskBadge } from '../components/RiskBadge';
import type { RootStackParamList } from '../navigation/types';

export const HomeScreen: React.FC = () => {
  const { transactions, verifyThreshold } = useApp();
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const flaggedCount = transactions.filter(
    (t) => t.score >= verifyThreshold
  ).length;

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <MobileHeader subtitle="Checkout review" />

      <View style={styles.scaffoldNote}>
        <Text style={styles.scaffoldNoteText}>
          Home scaffold ready — add Alerts over time SVG line chart and Filter
          dropdown per Trello checklist.
        </Text>
      </View>

      <View style={styles.kpiCard}>
        <Text style={styles.kpiLabel}>Flagged payments</Text>
        <View style={styles.kpiRow}>
          <Text style={styles.kpiValue}>{flaggedCount}</Text>
          <Text style={styles.kpiSub}>Offline replay</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Review list</Text>

      <FlatList
        data={transactions}
        keyExtractor={(item) => String(item.transaction_id)}
        renderItem={({ item }) => (
          <Pressable
            style={styles.rowCard}
            onPress={() =>
              navigation.navigate('CaseReview', {
                transactionId: item.transaction_id,
              })
            }
          >
            <View>
              <Text style={styles.txId}>TX-{item.transaction_id}</Text>
              <Text style={styles.txSub}>
                {item.risk_level} / {item.recommended_action}
                {item.identity_missing ? ' · No ID' : ''}
              </Text>
            </View>
            <View style={styles.rightCol}>
              <Text style={styles.score}>{item.score}</Text>
              <RiskBadge level={item.risk_level} />
            </View>
          </Pressable>
        )}
      />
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
  scaffoldNote: {
    backgroundColor: '#eff6ff',
    borderColor: '#93c5fd',
    borderWidth: 1,
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
  },
  scaffoldNoteText: {
    color: '#1e3a8a',
    fontSize: 12,
  },
  kpiCard: {
    backgroundColor: '#eff6ff',
    borderRadius: 12,
    padding: 14,
    marginBottom: 14,
  },
  kpiLabel: {
    fontSize: 13,
    color: '#475569',
    fontWeight: '500',
  },
  kpiRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginTop: 4,
  },
  kpiValue: {
    fontSize: 28,
    fontWeight: '800',
    color: '#1d4ed8',
  },
  kpiSub: {
    fontSize: 12,
    color: '#64748b',
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 8,
  },
  rowCard: {
    backgroundColor: '#ffffff',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    padding: 12,
    marginBottom: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  txId: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0f172a',
  },
  txSub: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 2,
  },
  rightCol: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  score: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1d4ed8',
  },
});
