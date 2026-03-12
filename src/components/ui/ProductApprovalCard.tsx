import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors } from '@/constants/theme';
import { Product } from '@/types';
import { StatusBadge } from './StatusBadge';

interface ProductApprovalCardProps {
  product: Product;
  onApprove: (id: string) => void;
  onReject: (id: string) => void;
  onPress?: (product: Product) => void;
}

export const ProductApprovalCard: React.FC<ProductApprovalCardProps> = ({
  product,
  onApprove,
  onReject,
  onPress,
}) => {
  return (
    <TouchableOpacity 
      style={styles.card} 
      onPress={() => onPress?.(product)}
      disabled={!onPress}
    >
      <Image 
        source={{ uri: product.images[0] || 'https://via.placeholder.com/80' }} 
        style={styles.image}
      />
      <View style={styles.content}>
        <Text style={styles.name} numberOfLines={1}>{product.name}</Text>
        <Text style={styles.price}>${product.price}</Text>
        <Text style={styles.category}>{product.category}</Text>
        <StatusBadge status={product.status} />
      </View>
      <View style={styles.actions}>
        <TouchableOpacity 
          style={[styles.actionButton, styles.approveButton]} 
          onPress={() => onApprove(product.id)}
        >
          <MaterialCommunityIcons name="check" size={20} color="#fff" />
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.actionButton, styles.rejectButton]} 
          onPress={() => onReject(product.id)}
        >
          <MaterialCommunityIcons name="close" size={20} color="#fff" />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: Colors.light.background,
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 8,
  },
  content: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'center',
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.light.text,
  },
  price: {
    fontSize: 14,
    color: Colors.light.tint,
    fontWeight: '600',
    marginTop: 4,
  },
  category: {
    fontSize: 12,
    color: Colors.light.icon,
    marginTop: 4,
  },
  actions: {
    justifyContent: 'center',
    gap: 8,
  },
  actionButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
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
