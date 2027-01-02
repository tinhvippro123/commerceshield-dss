import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface SignalRowProps {
  label: string;
  valueText: string;
  highlight?: boolean;
}

export const SignalRow: React.FC<SignalRowProps> = ({
  label,
  valueText,
  highlight = false,
}) => {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Text style={[styles.value, highlight && styles.highlight]}>
        {valueText}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 11,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  label: {
    fontSize: 14,
    color: '#334155',
  },
  value: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1d4ed8',
  },
  highlight: {
    color: '#b45309',
  },
});
