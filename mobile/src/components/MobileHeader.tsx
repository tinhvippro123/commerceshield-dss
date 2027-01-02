import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface MobileHeaderProps {
  subtitle?: string;
}

export const MobileHeader: React.FC<MobileHeaderProps> = ({ subtitle }) => {
  return (
    <View style={styles.wrapper}>
      <View style={styles.topRow}>
        <View style={styles.brandRow}>
          <View style={styles.logoCircle}>
            <Text style={styles.logoText}>C</Text>
          </View>
          <Text style={styles.brandTitle}>CommerceShield</Text>
        </View>
        <View style={styles.demoBadge}>
          <Text style={styles.demoBadgeText}>DEMO</Text>
        </View>
      </View>
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    paddingBottom: 12,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  logoCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#1d4ed8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 15,
  },
  brandTitle: {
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
  subtitle: {
    marginTop: 10,
    fontSize: 20,
    fontWeight: '700',
    color: '#0f172a',
  },
});
