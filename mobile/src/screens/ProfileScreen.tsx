import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useApp } from '../context/AppContext';
import { MobileHeader } from '../components/MobileHeader';
import type { RootStackParamList } from '../navigation/types';

export const ProfileScreen: React.FC = () => {
  const { currentUser, verifyThreshold, reviewThreshold, resetDemo } = useApp();
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <MobileHeader subtitle="Analyst profile" />
      <View style={styles.card}>
        <Text style={styles.title}>
          {currentUser.fullName} ({currentUser.role})
        </Text>
        <Text style={styles.sub}>
          Active policy: Verify &gt;= {verifyThreshold} · Review &gt;={' '}
          {reviewThreshold}
        </Text>
        <Text style={styles.note}>
          Profile scaffold ready — add threshold presets (Scenario B2), model
          version summary, and session decision counter.
        </Text>

        <Pressable style={styles.btn} onPress={resetDemo}>
          <Text style={styles.btnText}>Reset demo data</Text>
        </Pressable>

        <Pressable
          style={[styles.btn, { marginTop: 10 }]}
          onPress={() => navigation.replace('Login')}
        >
          <Text style={styles.btnText}>Switch role / Sign out</Text>
        </Pressable>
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
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0f172a',
  },
  sub: {
    fontSize: 13,
    color: '#475569',
    marginTop: 4,
  },
  note: {
    fontSize: 13,
    color: '#1e3a8a',
    marginTop: 12,
    lineHeight: 19,
  },
  btn: {
    marginTop: 14,
    paddingVertical: 11,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#cbd5e1',
    alignItems: 'center',
  },
  btnText: {
    fontWeight: '600',
    color: '#0f172a',
  },
});
