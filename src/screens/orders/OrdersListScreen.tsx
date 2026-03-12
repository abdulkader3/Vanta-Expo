import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors } from '@/constants/theme';
import { LoadingIndicator, ErrorDisplay, StatusBadge, EmptyState } from '@/components/ui';
import { orderService } from '@/services';
import { Order } from '@/types';

interface OrdersListScreenProps {
  navigation?: any;
}

export default function OrdersListScreen({ navigation }: OrdersListScreenProps) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      setLoading(true);
      const data = await orderService.getAllOrders();
      setOrders(data.data);
    } catch (err) {
      setError('Failed to load orders');
    } finally {
      setLoading(false);
    }
  };

  const renderOrder = ({ item }: { item: Order }) => (
    <TouchableOpacity 
      style={styles.orderCard}
      onPress={() => navigation?.navigate('OrderDetails', { orderId: item.id })}
    >
      <View style={styles.orderHeader}>
        <Text style={styles.orderId}>Order #{item.id}</Text>
        <StatusBadge status={item.status} />
      </View>
      
      <View style={styles.orderProducts}>
        {item.products.slice(0, 3).map((product, index) => (
          <Image 
            key={index}
            source={{ uri: product.image || 'https://via.placeholder.com/40' }} 
            style={styles.productThumb}
          />
        ))}
        {item.products.length > 3 && (
          <View style={styles.moreProducts}>
            <Text style={styles.moreProductsText}>+{item.products.length - 3}</Text>
          </View>
        )}
      </View>

      <View style={styles.orderFooter}>
        <Text style={styles.orderAmount}>${item.totalAmount.toFixed(2)}</Text>
        <Text style={styles.orderDate}>
          {new Date(item.createdAt).toLocaleDateString()}
        </Text>
      </View>
    </TouchableOpacity>
  );

  if (loading) return <LoadingIndicator fullScreen message="Loading orders..." />;
  if (error) return <ErrorDisplay message={error} onRetry={loadOrders} />;

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#667eea', '#764ba2']} style={styles.header}>
        <Text style={styles.title}>Orders</Text>
        <Text style={styles.subtitle}>{orders.length} total orders</Text>
      </LinearGradient>

      {orders.length === 0 ? (
        <EmptyState 
          title="No orders yet"
          message="Orders will appear here"
        />
      ) : (
        <FlatList
          data={orders}
          renderItem={renderOrder}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />
      )}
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
  list: {
    padding: 16,
  },
  orderCard: {
    backgroundColor: Colors.light.background,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  orderId: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.light.text,
  },
  orderProducts: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  productThumb: {
    width: 40,
    height: 40,
    borderRadius: 8,
    marginRight: 8,
  },
  moreProducts: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: Colors.light.icon,
    alignItems: 'center',
    justifyContent: 'center',
  },
  moreProductsText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  orderFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  orderAmount: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.light.tint,
  },
  orderDate: {
    fontSize: 12,
    color: Colors.light.icon,
  },
});
