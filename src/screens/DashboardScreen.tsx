import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, FlatList, Image, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Colors } from '@/constants/theme';
import { LoadingIndicator, ErrorDisplay, StatusBadge } from '@/components/ui';
import { productService, newProductService } from '@/services';
import { Product } from '@/types';
import { useAuth } from '@/context/AuthContext';

const StatCard: React.FC<{ title: string; value: string; icon: string; color: string }> = ({ 
  title, value, icon, color 
}) => (
  <View style={styles.statCard}>
    <View style={[styles.statIcon, { backgroundColor: color + '20' }]}>
      <MaterialCommunityIcons name={icon as any} size={24} color={color} />
    </View>
    <Text style={styles.statValue}>{value}</Text>
    <Text style={styles.statTitle}>{title}</Text>
  </View>
);

const QuickAction: React.FC<{ title: string; icon: string; onPress: () => void }> = ({ 
  title, icon, onPress 
}) => (
  <TouchableOpacity style={styles.quickAction} onPress={onPress}>
    <MaterialCommunityIcons name={icon as any} size={28} color={Colors.light.tint} />
    <Text style={styles.quickActionText}>{title}</Text>
  </TouchableOpacity>
);

export default function DashboardScreen() {
  const router = useRouter();
  const { user, logout } = useAuth();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [stats, setStats] = useState({ total: 0, active: 0, pending: 0, lowStock: 0 });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await newProductService.getMyProducts();
      setProducts(data.slice(0, 5));
      setStats({
        total: data.length,
        active: data.filter(p => p.status === 'active').length,
        pending: data.filter(p => p.status === 'pending').length,
        lowStock: data.filter(p => p.stock < 10).length,
      });
    } catch (err: any) {
      console.error('Dashboard load error:', err);
      if (err.message?.includes('unauthorized') || err.message?.includes('token') || err.message?.includes('401')) {
        setError('Session expired. Please login again.');
        setTimeout(async () => {
          await logout();
          router.replace('/login');
        }, 2000);
      } else {
        setError(err.message || 'Failed to load data');
      }
    } finally {
      setLoading(false);
    }
  };

  const menuItems = [
    { title: 'My Products', icon: 'package-variant', screen: 'MyProducts' },
    { title: 'All Products', icon: 'view-grid', screen: 'Products' },
    { title: 'Categories', icon: 'shape', screen: 'CategoryList' },
    { title: 'Orders', icon: 'cart', screen: 'OrdersList' },
    { title: 'Admin Panel', icon: 'shield-account', screen: 'AdminDashboard' },
    { title: 'Profile', icon: 'account', screen: 'Profile' },
  ];

  if (loading) return <LoadingIndicator fullScreen message="Loading..." />;
  if (error) return <ErrorDisplay message={error} onRetry={loadData} />;

  return (
    <ScrollView style={styles.container}>
      <LinearGradient colors={['#64ff52', '#337323']} style={styles.header}>
        <View style={styles.headerContent}>
          <Text style={styles.greeting}>Welcome back, {user?.fullName || user?.userName || 'User'}!</Text>
          <Text style={styles.title}>Dashboard</Text>
        </View>
        <TouchableOpacity style={styles.profileIcon} onPress={() => router.push('/(tabs)/profile')}>
          <MaterialCommunityIcons name="account-circle" size={48} color="#fff" />
        </TouchableOpacity>
      </LinearGradient>

      <View style={styles.statsContainer}>
        <StatCard title="Total Products" value={stats.total.toString()} icon="package-variant" color="#667eea" />
        <StatCard title="Active" value={stats.active.toString()} icon="check-circle" color="#28a745" />
        <StatCard title="Pending" value={stats.pending.toString()} icon="clock-outline" color="#ffc107" />
        <StatCard title="Low Stock" value={stats.lowStock.toString()} icon="alert" color="#dc3545" />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.quickActions}>
          <QuickAction title="Add Product" icon="plus-circle" onPress={() => Alert.alert('Coming Soon', 'Add Product feature coming soon!')} />
          <QuickAction title="View Orders" icon="cart" onPress={() => Alert.alert('Coming Soon', 'View Orders feature coming soon!')} />
          <QuickAction title="Categories" icon="shape" onPress={() => Alert.alert('Coming Soon', 'Categories feature coming soon!')} />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Recent Products</Text>
        {products.map((product) => (
          <TouchableOpacity 
            key={product.id} 
            style={styles.productItem}
            onPress={() => Alert.alert('Coming Soon', 'Product Detail coming soon!')}
          >
            <Image 
              source={{ uri: product.images && product.images[0] ? product.images[0] : 'https://via.placeholder.com/60' }} 
              style={styles.productImage}
            />
            <View style={styles.productInfo}>
              <Text style={styles.productName} numberOfLines={1}>{product.name}</Text>
              <Text style={styles.productPrice}>${product.price}</Text>
            </View>
            <StatusBadge status={product.status} />
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Menu</Text>
        {menuItems.map((item) => (
          <TouchableOpacity 
            key={item.title} 
            style={styles.menuItem}
            onPress={() => Alert.alert('Coming Soon', `${item.title} feature coming soon!`)}
          >
            <MaterialCommunityIcons name={item.icon as any} size={24} color={Colors.light.tint} />
            <Text style={styles.menuItemText}>{item.title}</Text>
            <MaterialCommunityIcons name="chevron-right" size={24} color={Colors.light.icon} />
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerContent: {
    flex: 1,
  },
  greeting: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.8)',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#fff',
    marginTop: 4,
  },
  profileIcon: {
    padding: 4,
  },
  statsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 12,
    marginTop: -28,
  },
  statCard: {
    width: '48%',
    backgroundColor: Colors.light.background,
    borderRadius: 16,
    padding: 16,
    margin: '1%',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  statValue: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.light.text,
  },
  statTitle: {
    fontSize: 12,
    color: Colors.light.icon,
    marginTop: 4,
  },
  section: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.light.text,
    marginBottom: 12,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  quickAction: {
    width: '31%',
    backgroundColor: Colors.light.background,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  quickActionText: {
    fontSize: 12,
    color: Colors.light.text,
    marginTop: 8,
    textAlign: 'center',
  },
  productItem: {
    flexDirection: 'row',
    backgroundColor: Colors.light.background,
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
    alignItems: 'center',
  },
  productImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
  },
  productInfo: {
    flex: 1,
    marginLeft: 12,
  },
  productName: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.light.text,
  },
  productPrice: {
    fontSize: 14,
    color: Colors.light.tint,
    fontWeight: '600',
    marginTop: 4,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.light.background,
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
  },
  menuItemText: {
    flex: 1,
    fontSize: 16,
    color: Colors.light.text,
    marginLeft: 12,
  },
});
