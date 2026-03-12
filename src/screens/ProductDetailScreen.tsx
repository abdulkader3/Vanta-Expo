import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Image, FlatList, Alert } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors } from '@/constants/theme';
import { LoadingIndicator, ErrorDisplay, StatusBadge } from '@/components/ui';
import { productAPIService, cartService } from '@/services';
import { Product } from '@/types';

interface ProductDetailScreenProps {
  navigation?: any;
  route?: any;
}

export default function ProductDetailScreen({ navigation, route }: ProductDetailScreenProps) {
  const productId = route?.params?.productId;
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');

  useEffect(() => {
    if (productId) loadProduct();
  }, [productId]);

  const loadProduct = async () => {
    try {
      setLoading(true);
      const data = await productAPIService.getProductById(productId);
      setProduct(data);
      if (data?.sizes?.length) setSelectedSize(data.sizes[0]);
      if (data?.colors?.length) setSelectedColor(data.colors[0]);
    } catch (err) {
      setError('Failed to load product');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = () => {
    Alert.alert(
      'Delete Product',
      'Are you sure you want to delete this product?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: async () => {
          await productAPIService.deleteProduct(productId);
          navigation?.goBack();
        }},
      ]
    );
  };

  const handleAddToCart = async () => {
    try {
      await cartService.addToCart(productId, 1, selectedSize, selectedColor);
      Alert.alert('Success', 'Added to cart!');
    } catch (err) {
      Alert.alert('Error', 'Failed to add to cart');
    }
  };

  if (loading) return <LoadingIndicator fullScreen message="Loading..." />;
  if (error || !product) return <ErrorDisplay message={error || 'Product not found'} onRetry={loadProduct} />;

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.imageContainer}>
          <Image 
            source={{ uri: product.images[selectedImage] || 'https://via.placeholder.com/300' }} 
            style={styles.mainImage}
          />
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => navigation?.goBack()}
          >
            <MaterialCommunityIcons name="arrow-left" size={24} color="#fff" />
          </TouchableOpacity>
        </View>

        {product.images.length > 1 && (
          <FlatList
            horizontal
            data={product.images}
            renderItem={({ item, index }) => (
              <TouchableOpacity onPress={() => setSelectedImage(index)}>
                <Image 
                  source={{ uri: item }} 
                  style={[styles.thumbnail, selectedImage === index && styles.thumbnailActive]} 
                />
              </TouchableOpacity>
            )}
            keyExtractor={(item, index) => index.toString()}
            contentContainerStyle={styles.thumbnailList}
          />
        )}

        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={styles.name}>{product.name}</Text>
            <StatusBadge status={product.status} />
          </View>

          <Text style={styles.price}>${product.price}</Text>
          <Text style={styles.category}>{product.category}</Text>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Description</Text>
            <Text style={styles.description}>{product.description}</Text>
          </View>

          {product.sizes.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Size</Text>
              <View style={styles.options}>
                {product.sizes.map((size) => (
                  <TouchableOpacity
                    key={size}
                    style={[styles.option, selectedSize === size && styles.optionActive]}
                    onPress={() => setSelectedSize(size)}
                  >
                    <Text style={[styles.optionText, selectedSize === size && styles.optionTextActive]}>
                      {size}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}

          {product.colors.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Color</Text>
              <View style={styles.options}>
                {product.colors.map((color) => (
                  <TouchableOpacity
                    key={color}
                    style={[styles.option, selectedColor === color && styles.optionActive]}
                    onPress={() => setSelectedColor(color)}
                  >
                    <Text style={[styles.optionText, selectedColor === color && styles.optionTextActive]}>
                      {color}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}

          <View style={styles.stockInfo}>
            <MaterialCommunityIcons name="package-variant" size={20} color={Colors.light.icon} />
            <Text style={styles.stockText}>Stock: {product.stock} units</Text>
          </View>

          {product.brand && (
            <View style={styles.stockInfo}>
              <MaterialCommunityIcons name="store" size={20} color={Colors.light.icon} />
              <Text style={styles.stockText}>Brand: {product.brand}</Text>
            </View>
          )}
        </View>
      </ScrollView>

      <View style={styles.actions}>
        <TouchableOpacity 
          style={styles.editButton}
          onPress={() => navigation?.navigate('ProductForm', { productId })}
        >
          <MaterialCommunityIcons name="pencil" size={24} color="#fff" />
          <Text style={styles.actionText}>Edit</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.cartButton} onPress={handleAddToCart}>
          <MaterialCommunityIcons name="cart-plus" size={24} color="#fff" />
          <Text style={styles.actionText}>Add to Cart</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.deleteButton} onPress={handleDelete}>
          <MaterialCommunityIcons name="delete" size={24} color="#fff" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  imageContainer: {
    position: 'relative',
  },
  mainImage: {
    width: '100%',
    height: 350,
    resizeMode: 'cover',
  },
  backButton: {
    position: 'absolute',
    top: 50,
    left: 16,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  thumbnailList: {
    padding: 16,
  },
  thumbnail: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginRight: 8,
    opacity: 0.6,
  },
  thumbnailActive: {
    opacity: 1,
    borderWidth: 2,
    borderColor: Colors.light.tint,
  },
  content: {
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  name: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.light.text,
    flex: 1,
  },
  price: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.light.tint,
    marginTop: 8,
  },
  category: {
    fontSize: 16,
    color: Colors.light.icon,
    marginTop: 4,
  },
  section: {
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.light.text,
    marginBottom: 12,
  },
  description: {
    fontSize: 14,
    color: Colors.light.icon,
    lineHeight: 22,
  },
  options: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  option: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.light.icon,
    marginRight: 8,
    marginBottom: 8,
  },
  optionActive: {
    backgroundColor: Colors.light.tint,
    borderColor: Colors.light.tint,
  },
  optionText: {
    fontSize: 14,
    color: Colors.light.text,
  },
  optionTextActive: {
    color: '#fff',
  },
  stockInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
  },
  stockText: {
    fontSize: 14,
    color: Colors.light.icon,
    marginLeft: 8,
  },
  actions: {
    flexDirection: 'row',
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    gap: 8,
  },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.light.tint,
    padding: 14,
    borderRadius: 12,
    flex: 1,
  },
  cartButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#28a745',
    padding: 14,
    borderRadius: 12,
    flex: 2,
  },
  deleteButton: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#dc3545',
    padding: 14,
    borderRadius: 12,
    width: 50,
  },
  actionText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
});
