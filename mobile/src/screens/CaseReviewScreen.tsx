import React, { useState } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useApp } from '../context/AppContext';
import { ScoreHeaderCard } from '../components/ScoreHeaderCard';
import { SignalRow } from '../components/SignalRow';
import type { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'CaseReview'>;

export const CaseReviewScreen: React.FC<Props> = ({ route, navigation }) => {
  const { transactionId } = route.params;
  const { transactions, submitDecision, hasDecided, currentUser } = useApp();
  const [note, setNote] = useState('');
  const [showCompare, setShowCompare] = useState(false);

  const tx = transactions.find((t) => t.transaction_id === transactionId);

  if (!tx) {
    return (
      <SafeAreaView style={styles.container}>
        <Text>Case not found.</Text>
      </SafeAreaView>
    );
  }

  const decided = hasDecided(tx.transaction_id);

  const handleSave = (action: 'Review' | 'Verify' | 'Allow') => {
    if (!note.trim()) {
      Alert.alert('Reason required', 'Please enter a decision note first.');
      return;
    }
    submitDecision(tx.transaction_id, action, note);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.headerRow}>
          <Pressable onPress={() => navigation.goBack()}>
            <Text style={styles.backText}>&lt; Case review</Text>
          </Pressable>
          <View style={styles.demoBadge}>
            <Text style={styles.demoBadgeText}>DEMO CASE</Text>
          </View>
        </View>

        <Text style={styles.caseTitle}>TX-{tx.transaction_id}</Text>

        <ScoreHeaderCard score={tx.score} />

        <Text style={styles.sectionTitle}>Evidence / model signals</Text>
        <SignalRow
          label="Identity data"
          valueText={
            tx.identity_missing
              ? 'Missing'
              : `Available (${tx.identity?.device_type})`
          }
          highlight={tx.identity_missing}
        />
        {tx.signals.map((s) => (
          <SignalRow
            key={s.name}
            label={s.name}
            valueText={`${Math.round(s.value * 100)}%`}
          />
        ))}
        <SignalRow
          label="Model comparison"
          valueText={tx.score_full !== null ? 'Available' : 'No-identity only'}
        />

        {showCompare && (
          <View style={styles.compareBox}>
            <Text style={styles.compareTitle}>Model comparison</Text>
            <Text style={styles.compareLine}>
              Full model (with identity):{' '}
              {tx.score_full !== null ? tx.score_full : 'N/A (Identity missing)'}
            </Text>
            <Text style={styles.compareLine}>
              Fallback model (no identity): {tx.score_no_identity}
            </Text>
          </View>
        )}

        <Text style={styles.sectionTitle}>Decision note</Text>
        <TextInput
          style={styles.input}
          placeholder="Add reason before saving..."
          value={note}
          onChangeText={setNote}
          multiline
        />

        <Pressable
          style={[
            styles.primaryBtn,
            currentUser.role === 'Viewer' && styles.disabledBtn,
          ]}
          disabled={currentUser.role === 'Viewer'}
          onPress={() => handleSave('Review')}
        >
          <Text style={styles.primaryBtnText}>Send to review</Text>
        </Pressable>

        <Pressable
          style={styles.outlineBtn}
          onPress={() => setShowCompare((v) => !v)}
        >
          <Text style={styles.outlineBtnText}>Compare models</Text>
        </Pressable>

        <View style={styles.labelBox}>
          <Text style={styles.labelText}>
            Dataset label:{' '}
            {decided
              ? tx.is_fraud === 1
                ? 'Fraud (isFraud = 1)'
                : 'Legitimate (isFraud = 0)'
              : 'Hidden until decision is saved'}
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  scroll: {
    padding: 16,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  backText: {
    fontSize: 17,
    fontWeight: '700',
    color: '#0f172a',
  },
  demoBadge: {
    backgroundColor: '#e0f2fe',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  demoBadgeText: {
    color: '#0369a1',
    fontSize: 11,
    fontWeight: '700',
  },
  caseTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#0f172a',
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0f172a',
    marginTop: 12,
    marginBottom: 8,
  },
  compareBox: {
    backgroundColor: '#eff6ff',
    borderRadius: 10,
    padding: 12,
    marginTop: 6,
  },
  compareTitle: {
    fontWeight: '700',
    color: '#1e3a8a',
    marginBottom: 4,
  },
  compareLine: {
    fontSize: 13,
    color: '#334155',
  },
  input: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 10,
    padding: 12,
    minHeight: 70,
    textAlignVertical: 'top',
  },
  primaryBtn: {
    backgroundColor: '#1d4ed8',
    borderRadius: 10,
    paddingVertical: 13,
    alignItems: 'center',
    marginTop: 12,
  },
  disabledBtn: {
    opacity: 0.5,
  },
  primaryBtnText: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 15,
  },
  outlineBtn: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#1d4ed8',
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 10,
  },
  outlineBtnText: {
    color: '#1d4ed8',
    fontWeight: '700',
    fontSize: 15,
  },
  labelBox: {
    marginTop: 16,
    padding: 12,
    borderRadius: 10,
    backgroundColor: '#f1f5f9',
  },
  labelText: {
    fontSize: 13,
    color: '#334155',
    fontWeight: '600',
  },
});
