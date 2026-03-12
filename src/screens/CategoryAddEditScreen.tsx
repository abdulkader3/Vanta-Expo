import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Image, Alert } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors } from '@/constants/theme';
import { LoadingIndicator, FormInput } from '@/components/ui';
import { categoryService } from '@/services';
import { Category } from '@/types';

interface CategoryAddEditScreenProps {
  navigation?: any;
  route?: any;
}

export default function CategoryAddEditScreen({ navigation, route }: CategoryAddEditScreenProps) {
  const categoryId = route?.params?.categoryId;
  const isEditing = !!categoryId;

  const [loading, setLoading] = useState(false);
  const [category, setCategory] = useState<Partial<Category>>({
    name: '',
    image: '',
  });

  useEffect(() => {
    if (isEditing) loadCategory();
  }, [categoryId]);

  const loadCategory = async () => {
    try {
      setLoading(true);
      const data = await categoryService.getCategoryById(categoryId);
      if (data) setCategory(data);
    } catch (err) {
      Alert.alert('Error', 'Failed to load category');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!category.name) {
      Alert.alert('Error', 'Please enter category name');
      return;
    }
    try {
      setLoading(true);
      if (isEditing) {
        await categoryService.updateCategory(categoryId, category);
      } else {
        await categoryService.createCategory(category);
      }
      Alert.alert('Success', `Category ${isEditing ? 'updated' : 'created'}!`);
      navigation?.goBack();
    } catch (err) {
      Alert.alert('Error', 'Failed to save category');
    } finally {
      setLoading(false);
    }
  };

  const pickImage = () => {
    setCategory({ ...category, image: 'https://picsum.photos/200?random=' + Date.now() });
  };

  if (loading && isEditing) return <LoadingIndicator fullScreen message="Loading..." />;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation?.goBack()}>
          <MaterialCommunityIcons name="arrow-left" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.title}>{isEditing ? 'Edit Category' : 'Add Category'}</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.content}>
        <TouchableOpacity style={styles.imagePicker} onPress={pickImage}>
          {category.image ? (
            <Image source={{ uri: category.image }} style={styles.categoryImage} />
          ) : (
            <View style={styles.imagePlaceholder}>
              <MaterialCommunityIcons name="image-plus" size={48} color={Colors.light.icon} />
              <Text style={styles.imagePlaceholderText}>Add Image</Text>
            </View>
          )}
        </TouchableOpacity>

        <FormInput
          label="Category Name"
          placeholder="Enter category name"
          value={category.name}
          onChangeText={(text) => setCategory({ ...category, name: text })}
        />

        <TouchableOpacity 
          style={styles.saveButton}
          onPress={handleSave}
          disabled={loading}
        >
          <Text style={styles.saveButtonText}>
            {loading ? 'Saving...' : (isEditing ? 'Update Category' : 'Create Category')}
          </Text>
        </TouchableOpacity>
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    paddingTop: 50,
    backgroundColor: Colors.light.tint,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#fff',
  },
  content: {
    padding: 16,
  },
  imagePicker: {
    width: '100%',
    height: 200,
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 20,
  },
  categoryImage: {
    width: '100%',
    height: '100%',
  },
  imagePlaceholder: {
    flex: 1,
    backgroundColor: Colors.light.background,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: Colors.light.icon,
    borderStyle: 'dashed',
    borderRadius: 12,
  },
  imagePlaceholderText: {
    marginTop: 8,
    fontSize: 14,
    color: Colors.light.icon,
  },
  saveButton: {
    backgroundColor: Colors.light.tint,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 20,
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});
