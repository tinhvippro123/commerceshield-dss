import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useApp } from '../context/AppContext';
import { MobileHeader } from '../components/MobileHeader';
import type { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

export const LoginScreen: React.FC<Props> = ({ navigation }) => {
  const { setCurrentUser } = useApp();

  const loginAs = (role: 'Analyst' | 'Viewer', username: string) => {
    setCurrentUser({
      username,
      fullName: role === 'Analyst' ? 'Alex Nguyen' : 'Casey Le',
      role,
    });
    navigation.replace('MainTabs');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <MobileHeader subtitle="Sign in to Mobile Demo" />
        <Text style={styles.note}>
          Login scaffold ready — expand with username/password inputs and role
          badge details.
        </Text>

        <Pressable
          style={styles.primaryBtn}
          onPress={() => loginAs('Analyst', 'analyst01')}
        >
          <Text style={styles.primaryText}>Continue as Fraud Analyst</Text>
        </Pressable>

        <Pressable
          style={styles.outlineBtn}
          onPress={() => loginAs('Viewer', 'viewer01')}
        >
          <Text style={styles.outlineText}>Continue as Read-only Viewer</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    padding: 18,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  note: {
    fontSize: 13,
    color: '#64748b',
    marginBottom: 16,
  },
  primaryBtn: {
    backgroundColor: '#1d4ed8',
    borderRadius: 10,
    paddingVertical: 13,
    alignItems: 'center',
  },
  primaryText: {
    color: '#ffffff',
    fontWeight: '700',
  },
  outlineBtn: {
    marginTop: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#cbd5e1',
    paddingVertical: 13,
    alignItems: 'center',
  },
  outlineText: {
    color: '#0f172a',
    fontWeight: '600',
  },
});
