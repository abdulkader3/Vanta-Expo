import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

interface ApprovalActionButtonsProps {
  onApprove: () => void;
  onReject: () => void;
  loading?: boolean;
}

export const ApprovalActionButtons: React.FC<ApprovalActionButtonsProps> = ({
  onApprove,
  onReject,
  loading = false,
}) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity 
        style={[styles.button, styles.approveButton]} 
        onPress={onApprove}
        disabled={loading}
      >
        <MaterialCommunityIcons name="check-circle" size={24} color="#fff" />
      </TouchableOpacity>
      <TouchableOpacity 
        style={[styles.button, styles.rejectButton]} 
        onPress={onReject}
        disabled={loading}
      >
        <MaterialCommunityIcons name="close-circle" size={24} color="#fff" />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 12,
  },
  button: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  approveButton: {
    backgroundColor: '#28a745',
  },
  rejectButton: {
    backgroundColor: '#dc3545',
  },
});
