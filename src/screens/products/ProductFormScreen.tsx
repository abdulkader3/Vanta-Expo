import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, TextInput, Image, Alert } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors } from '@/constants/theme';
import { LoadingIndicator } from '@/components/ui';
import { productService } from '@/services';
import { Product } from '@/types';

interface ProductFormScreenProps {
  navigation?: any;
  route?: any;
}

export default function ProductFormScreen({ navigation, route }: ProductFormScreenProps) {
  const productId = route?.params?.productId;
  const isEditing = !!productId;

  const [loading, setLoading] = useState(false);
  const [product, setProduct] = useState<Partial<Product>>({
    name: '',
    description: '',
    price: 0,
    category: '',
    stock: 0,
    brand: '',
    images: [],
    sizes: [],
    colors: [],
  });

  useEffect(() => {
    if (isEditing) loadProduct();
  }, [productId]);

  const loadProduct = async () => {
    try {
      setLoading(true);
      const data = await productService.getProductById(productId);
      if (data) setProduct(data);
    } catch (err) {
      Alert.alert('Error', 'Failed to load product');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!product.name || !product.price) {
      Alert.alert('Error', 'Please fill in required fields');
      return;
    }
    try {
      setLoading(true);
      if (isEditing) {
        await productService.updateProduct(productId, product);
      } else {
        await productService.createProduct(product);
      }
      Alert.alert('Success', `Product ${isEditing ? 'updated' : 'created'} successfully!`);
      navigation?.goBack();
    } catch (err) {
      Alert.alert('Error', 'Failed to save product');
    } finally {
      setLoading(false);
    }
  };

  const addImage = () => {
    const newImage = 'https://picsum.photos/400/400?random=' + Date.now();
    setProduct({ ...product, images: [...(product.images || []), newImage] });
  };

  if (loading && isEditing) return <LoadingIndicator fullScreen message="Loading..." />;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation?.goBack()}>
          <MaterialCommunityIcons name="arrow-left" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.title}>{isEditing ? 'Edit Product' : 'New Product'}</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.content}>
        <View style={styles.imageSection}>
          <Text style={styles.label}>Product Images</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <TouchableOpacity style={styles.addImageBtn} onPress={addImage}>
              <MaterialCommunityIcons name="plus" size={32} color={Colors.light.icon} />
            </TouchableOpacity>
            {product.images?.map((img, index) => (
              <Image key={index} source={{ uri: img }} style={styles.productImage} />
            ))}
          </ScrollView>
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Product Name *</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter product name"
            placeholderTextColor={Colors.light.icon}
            value={product.name}
            onChangeText={(text) => setProduct({ ...product, name: text })}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Description</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Enter product description"
            placeholderTextColor={Colors.light.icon}
            value={product.description}
            onChangeText={(text) => setProduct({ ...product, description: text })}
            multiline
            numberOfLines={4}
          />
        </View>

        <View style={styles.row}>
          <View style={[styles.inputGroup, { flex: 1, marginRight: 8 }]}>
            <Text style={styles.label}>Price *</Text>
            <TextInput
              style={styles.input}
              placeholder="0.00"
              placeholderTextColor={Colors.light.icon}
              keyboardType="numeric"
              value={product.price?.toString()}
              onChangeText={(text) => setProduct({ ...product, price: parseFloat(text) || 0 })}
            />
          </View>
          <View style={[styles.inputGroup, { flex: 1, marginLeft: 8 }]}>
            <Text style={styles.label}>Stock</Text>
            <TextInput
              style={styles.input}
              placeholder="0"
              placeholderTextColor={Colors.light.icon}
              keyboardType="numeric"
              value={product.stock?.toString()}
              onChangeText={(text) => setProduct({ ...product, stock: parseInt(text) || 0 })}
            />
          </View>
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Category</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter category"
            placeholderTextColor={Colors.light.icon}
            value={product.category}
            onChangeText={(text) => setProduct({ ...product, category: text })}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Brand</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter brand"
            placeholderTextColor={Colors.light.icon}
            value={product.brand}
            onChangeText={(text) => setProduct({ ...product, brand: text })}
          />
        </View>

        <TouchableOpacity 
          style={styles.saveButton}
          onPress={handleSave}
          disabled={loading}
        >
          <Text style={styles.saveButtonText}>
            {loading ? 'Saving...' : (isEditing ? 'Update Product' : 'Create Product')}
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
  imageSection: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.light.text,
    marginBottom: 8,
  },
  addImageBtn: {
    width: 80,
    height: 80,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: Colors.light.icon,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  productImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginRight: 8,
  },
  inputGroup: {
    marginBottom: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: Colors.light.icon,
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: Colors.light.text,
    backgroundColor: Colors.light.background,
  },
  textArea: {
    minHeight: 100,
    textAlignVertical: 'top',
  },
  row: {
    flexDirection: 'row',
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
