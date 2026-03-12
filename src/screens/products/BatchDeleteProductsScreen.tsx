import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Image, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors } from '@/constants/theme';
import { LoadingIndicator, ErrorDisplay, EmptyState } from '@/components/ui';
import { productService } from '@/services';
import { Product } from '@/types';

interface BatchDeleteProductsScreenProps {
  navigation?: any;
}

export default function BatchDeleteProductsScreen({ navigation }: BatchDeleteProductsScreenProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const data = await productService.getMyProducts();
      setProducts(data);
    } catch (err) {
      setError('Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  const toggleSelect = (id: string) => {
    setSelectedIds(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const selectAll = () => {
    if (selectedIds.length === products.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(products.map(p => p.id));
    }
  };

  const handleDelete = () => {
    if (selectedIds.length === 0) return;
    
    Alert.alert(
      'Delete Products',
      `Are you sure you want to delete ${selectedIds.length} product(s)?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: async () => {
          try {
            setLoading(true);
            await productService.batchDeleteProducts(selectedIds);
            setSelectedIds([]);
            loadProducts();
          } catch (err) {
            Alert.alert('Error', 'Failed to delete products');
          } finally {
            setLoading(false);
          }
        }},
      ]
    );
  };

  const renderProduct = ({ item }: { item: Product }) => {
    const isSelected = selectedIds.includes(item.id);
    return (
      <TouchableOpacity 
        style={[styles.productCard, isSelected && styles.productCardSelected]}
        onPress={() => toggleSelect(item.id)}
      >
        <View style={styles.checkbox}>
          {isSelected && <MaterialCommunityIcons name="check" size={20} color="#fff" />}
        </View>
        <Image 
          source={{ uri: item.images[0] || 'https://via.placeholder.com/60' }} 
          style={styles.productImage}
        />
        <View style={styles.productContent}>
          <Text style={styles.productName} numberOfLines={1}>{item.name}</Text>
          <Text style={styles.productPrice}>${item.price}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  if (loading) return <LoadingIndicator fullScreen message="Loading..." />;
  if (error) return <ErrorDisplay message={error} onRetry={loadProducts} />;

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#667eea', '#764ba2']} style={styles.header}>
        <View style={styles.headerTop}>
          <TouchableOpacity onPress={() => navigation?.goBack()}>
            <MaterialCommunityIcons name="arrow-left" size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.title}>Batch Delete</Text>
          <TouchableOpacity onPress={selectAll}>
            <Text style={styles.selectAll}>
              {selectedIds.length === products.length ? 'Deselect All' : 'Select All'}
            </Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.subtitle}>
          {selectedIds.length} product(s) selected
        </Text>
      </LinearGradient>

      {products.length === 0 ? (
        <EmptyState title="No products" message="You don't have any products to delete" />
      ) : (
        <FlatList
          data={products}
          renderItem={renderProduct}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />
      )}

      {selectedIds.length > 0 && (
        <TouchableOpacity style={styles.deleteButton} onPress={handleDelete}>
          <MaterialCommunityIcons name="delete" size={24} color="#fff" />
          <Text style={styles.deleteButtonText}>
            Delete {selectedIds.length} Product(s)
          </Text>
        </TouchableOpacity>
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
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#fff',
  },
  selectAll: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  subtitle: {
    color: 'rgba(255,255,255,0.8)',
    marginTop: 8,
  },
  list: {
    padding: 16,
  },
  productCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.light.background,
    borderRadius: 12,
    marginBottom: 12,
    padding: 12,
  },
  productCardSelected: {
    borderWidth: 2,
    borderColor: '#dc3545',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: Colors.light.icon,
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#dc3545',
    borderColor: '#dc3545',
  },
  productImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
  },
  productContent: {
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
  deleteButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#dc3545',
    padding: 16,
    margin: 16,
    borderRadius: 12,
  },
  deleteButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    marginLeft: 8,
  },
});
