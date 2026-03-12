import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

type Status = 'active' | 'pending' | 'rejected' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

interface StatusBadgeProps {
  status: Status;
}

const statusColors: Record<Status, { bg: string; text: string }> = {
  active: { bg: '#d4edda', text: '#155724' },
  pending: { bg: '#fff3cd', text: '#856404' },
  rejected: { bg: '#f8d7da', text: '#721c24' },
  processing: { bg: '#cce5ff', text: '#004085' },
  shipped: { bg: '#d1ecf1', text: '#0c5460' },
  delivered: { bg: '#d4edda', text: '#155724' },
  cancelled: { bg: '#f8d7da', text: '#721c24' },
};

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const colors = statusColors[status] || statusColors.pending;

  return (
    <View style={[styles.badge, { backgroundColor: colors.bg }]}>
      <Text style={[styles.text, { color: colors.text }]}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  text: {
    fontSize: 12,
    fontWeight: '600',
  },
});
