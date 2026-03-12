import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Image, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors } from '@/constants/theme';
import { LoadingIndicator, ErrorDisplay, EmptyState } from '@/components/ui';
import { categoryService } from '@/services';
import { Category } from '@/types';

interface CategoryListScreenProps {
  navigation?: any;
}

export default function CategoryListScreen({ navigation }: CategoryListScreenProps) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      setLoading(true);
      const data = await categoryService.getAllCategories();
      setCategories(data);
    } catch (err) {
      setError('Failed to load categories');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = (id: string, name: string) => {
    Alert.alert(
      'Delete Category',
      `Are you sure you want to delete "${name}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: async () => {
          await categoryService.deleteCategory(id);
          loadCategories();
        }},
      ]
    );
  };

  const renderCategory = ({ item }: { item: Category }) => (
    <TouchableOpacity 
      style={styles.categoryCard}
      onPress={() => navigation?.navigate('CategoryAddEdit', { categoryId: item.id })}
    >
      <Image 
        source={{ uri: item.image || 'https://via.placeholder.com/60' }} 
        style={styles.categoryImage}
      />
      <View style={styles.categoryContent}>
        <Text style={styles.categoryName}>{item.name}</Text>
        <Text style={styles.categoryCount}>{item.productCount || 0} products</Text>
      </View>
      <TouchableOpacity 
        style={styles.deleteBtn}
        onPress={() => handleDelete(item.id, item.name)}
      >
        <MaterialCommunityIcons name="delete" size={20} color="#dc3545" />
      </TouchableOpacity>
    </TouchableOpacity>
  );

  if (loading) return <LoadingIndicator fullScreen message="Loading..." />;
  if (error) return <ErrorDisplay message={error} onRetry={loadCategories} />;

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#667eea', '#764ba2']} style={styles.header}>
        <Text style={styles.title}>Categories</Text>
        <TouchableOpacity 
          style={styles.addButton}
          onPress={() => navigation?.navigate('CategoryAddEdit', {})}
        >
          <MaterialCommunityIcons name="plus" size={24} color="#fff" />
        </TouchableOpacity>
      </LinearGradient>

      {categories.length === 0 ? (
        <EmptyState 
          title="No categories"
          message="Add your first category"
          actionLabel="Add Category"
          onAction={() => navigation?.navigate('CategoryAddEdit', {})}
        />
      ) : (
        <FlatList
          data={categories}
          renderItem={renderCategory}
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 24,
    paddingTop: 50,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#fff',
  },
  addButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  list: {
    padding: 16,
  },
  categoryCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.light.background,
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
  },
  categoryImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
  },
  categoryContent: {
    flex: 1,
    marginLeft: 12,
  },
  categoryName: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.light.text,
  },
  categoryCount: {
    fontSize: 14,
    color: Colors.light.icon,
    marginTop: 4,
  },
  deleteBtn: {
    padding: 8,
  },
});
