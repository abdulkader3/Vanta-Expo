import React, { useState } from 'react';
import { View, Text, TextInput, Modal, TouchableOpacity, StyleSheet } from 'react-native';
import { Colors } from '@/constants/theme';

interface RejectionModalProps {
  visible: boolean;
  productId: string | null;
  onClose: () => void;
  onReject: (id: string, reason: string) => void;
}

export const RejectionModal: React.FC<RejectionModalProps> = ({
  visible,
  productId,
  onClose,
  onReject,
}) => {
  const [reason, setReason] = useState('');

  const handleReject = () => {
    if (productId && reason.trim()) {
      onReject(productId, reason);
      setReason('');
    }
  };

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.overlay}>
        <View style={styles.container}>
          <Text style={styles.title}>Reject Product</Text>
          <Text style={styles.subtitle}>Please provide a reason for rejection</Text>
          
          <TextInput
            style={styles.input}
            placeholder="Enter rejection reason..."
            placeholderTextColor={Colors.light.icon}
            value={reason}
            onChangeText={setReason}
            multiline
            numberOfLines={4}
          />
          
          <View style={styles.buttons}>
            <TouchableOpacity style={styles.cancelButton} onPress={onClose}>
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.rejectButton, !reason.trim() && styles.disabledButton]} 
              onPress={handleReject}
              disabled={!reason.trim()}
            >
              <Text style={styles.rejectText}>Reject</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  container: {
    backgroundColor: Colors.light.background,
    borderRadius: 16,
    padding: 24,
    width: '100%',
    maxWidth: 400,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.light.text,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.light.icon,
    marginTop: 4,
    marginBottom: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: Colors.light.icon,
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: Colors.light.text,
    minHeight: 100,
    textAlignVertical: 'top',
  },
  buttons: {
    flexDirection: 'row',
    marginTop: 20,
    gap: 12,
  },
  cancelButton: {
    flex: 1,
    padding: 14,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.light.icon,
    alignItems: 'center',
  },
  cancelText: {
    fontSize: 16,
    color: Colors.light.text,
    fontWeight: '600',
  },
  rejectButton: {
    flex: 1,
    padding: 14,
    borderRadius: 8,
    backgroundColor: '#dc3545',
    alignItems: 'center',
  },
  rejectText: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '600',
  },
  disabledButton: {
    opacity: 0.5,
  },
});
