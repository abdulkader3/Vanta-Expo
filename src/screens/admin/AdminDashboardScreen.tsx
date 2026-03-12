import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Modal } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors } from '@/constants/theme';
import { LoadingIndicator, ErrorDisplay, ProductApprovalCard, ApprovalStatsCard, RejectionModal } from '@/components/ui';
import { adminProductService, orderService } from '@/services';
import { Product } from '@/types';

interface AdminDashboardScreenProps {
  navigation?: any;
}

export default function AdminDashboardScreen({ navigation }: AdminDashboardScreenProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const data = await adminProductService.getAllProductsForAdmin();
      setProducts(data);
    } catch (err) {
      setError('Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (id: string) => {
    try {
      await adminProductService.approveProduct(id);
      loadProducts();
    } catch (err) {
      console.error('Failed to approve');
    }
  };

  const handleReject = (id: string) => {
    setSelectedProductId(id);
    setShowRejectModal(true);
  };

  const confirmReject = async (reason: string) => {
    if (selectedProductId) {
      try {
        await adminProductService.rejectProduct(selectedProductId, reason);
        setShowRejectModal(false);
        setSelectedProductId(null);
        loadProducts();
      } catch (err) {
        console.error('Failed to reject');
      }
    }
  };

  const pendingProducts = products.filter(p => p.status === 'pending');
  const approvedProducts = products.filter(p => p.status === 'active');
  const rejectedProducts = products.filter(p => p.status === 'rejected');

  if (loading) return <LoadingIndicator fullScreen message="Loading..." />;
  if (error) return <ErrorDisplay message={error} onRetry={loadProducts} />;

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#667eea', '#764ba2']} style={styles.header}>
        <Text style={styles.title}>Admin Dashboard</Text>
        <Text style={styles.subtitle}>Product Approvals</Text>
      </LinearGradient>

      <View style={styles.statsContainer}>
        <ApprovalStatsCard
          total={products.length}
          approved={approvedProducts.length}
          pending={pendingProducts.length}
          rejected={rejectedProducts.length}
        />
      </View>

      <FlatList
        data={pendingProducts}
        renderItem={({ item }) => (
          <ProductApprovalCard
            product={item}
            onApprove={handleApprove}
            onReject={handleReject}
            onPress={(p) => navigation?.navigate('ProductDetail', { productId: p.id })}
          />
        )}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.empty}>
            <MaterialCommunityIcons name="check-circle" size={64} color="#28a745" />
            <Text style={styles.emptyText}>No pending approvals</Text>
          </View>
        }
      />

      <RejectionModal
        visible={showRejectModal}
        productId={selectedProductId}
        onClose={() => setShowRejectModal(false)}
        onReject={confirmReject}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    padding: 24,
    paddingTop: 50,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#fff',
  },
  subtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 4,
  },
  statsContainer: {
    padding: 16,
    marginTop: -40,
  },
  list: {
    padding: 16,
    paddingTop: 0,
  },
  empty: {
    alignItems: 'center',
    padding: 40,
  },
  emptyText: {
    fontSize: 16,
    color: '#28a745',
    marginTop: 16,
  },
});
