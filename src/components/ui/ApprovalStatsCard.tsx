import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors } from '@/constants/theme';

interface ApprovalStatsCardProps {
  total: number;
  approved: number;
  pending: number;
  rejected: number;
}

export const ApprovalStatsCard: React.FC<ApprovalStatsCardProps> = ({
  total,
  approved,
  pending,
  rejected,
}) => {
  const stats = [
    { label: 'Total', value: total, color: Colors.light.tint, icon: 'package-variant' },
    { label: 'Approved', value: approved, color: '#28a745', icon: 'check-circle' },
    { label: 'Pending', value: pending, color: '#ffc107', icon: 'clock-outline' },
    { label: 'Rejected', value: rejected, color: '#dc3545', icon: 'close-circle' },
  ];

  return (
    <View style={styles.container}>
      {stats.map((stat, index) => (
        <View key={stat.label} style={styles.stat}>
          <View style={[styles.iconContainer, { backgroundColor: stat.color + '20' }]}>
            <MaterialCommunityIcons name={stat.icon as any} size={20} color={stat.color} />
          </View>
          <Text style={styles.value}>{stat.value}</Text>
          <Text style={styles.label}>{stat.label}</Text>
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: Colors.light.background,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
  },
  stat: {
    flex: 1,
    alignItems: 'center',
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  value: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.light.text,
  },
  label: {
    fontSize: 12,
    color: Colors.light.icon,
    marginTop: 2,
  },
});
