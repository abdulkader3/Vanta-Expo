import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Image, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors } from '@/constants/theme';
import { FormInput } from '@/components/ui';
import { newProductService } from '@/services';

interface AddProductBasicScreenProps {
  navigation?: any;
}

export default function AddProductBasicScreen({ navigation }: AddProductBasicScreenProps) {
  const [productData, setProductData] = useState({
    name: '',
    description: '',
    price: 0,
    category: '',
    brand: '',
    image: '',
  });

  const handlePickImage = async () => {
    const image = await newProductService.pickProductImage();
    if (image) {
      setProductData({ ...productData, image });
    } else {
      setProductData({ ...productData, image: 'https://picsum.photos/400/400?random=' + Date.now() });
    }
  };

  const handleNext = () => {
    if (!productData.name || !productData.price) {
      Alert.alert('Error', 'Please fill in required fields');
      return;
    }
    navigation?.navigate('AddProductMedia', { productData });
  };

  return (
    <ScrollView style={styles.container}>
      <LinearGradient colors={['#667eea', '#764ba2']} style={styles.header}>
        <TouchableOpacity onPress={() => navigation?.goBack()}>
          <MaterialCommunityIcons name="arrow-left" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.title}>Add Product</Text>
        <View style={{ width: 24 }} />
      </LinearGradient>

      <View style={styles.content}>
        <TouchableOpacity style={styles.imagePicker} onPress={handlePickImage}>
          {productData.image ? (
            <Image source={{ uri: productData.image }} style={styles.productImage} />
          ) : (
            <View style={styles.imagePlaceholder}>
              <MaterialCommunityIcons name="camera-plus" size={48} color={Colors.light.icon} />
              <Text style={styles.imagePlaceholderText}>Add Product Image</Text>
            </View>
          )}
        </TouchableOpacity>

        <FormInput
          label="Product Name *"
          placeholder="Enter product name"
          value={productData.name}
          onChangeText={(text) => setProductData({ ...productData, name: text })}
        />

        <FormInput
          label="Description"
          placeholder="Enter product description"
          value={productData.description}
          onChangeText={(text) => setProductData({ ...productData, description: text })}
          multiline
          numberOfLines={4}
        />

        <View style={styles.row}>
          <FormInput
            label="Price *"
            placeholder="0.00"
            value={productData.price?.toString() || ''}
            onChangeText={(text) => setProductData({ ...productData, price: parseFloat(text) || 0 })}
            keyboardType="numeric"
          />
        </View>

        <FormInput
          label="Category"
          placeholder="Select category"
          value={productData.category}
          onChangeText={(text) => setProductData({ ...productData, category: text })}
        />

        <FormInput
          label="Brand"
          placeholder="Enter brand name"
          value={productData.brand}
          onChangeText={(text) => setProductData({ ...productData, brand: text })}
        />

        <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
          <Text style={styles.nextButtonText}>Next: Media</Text>
          <MaterialCommunityIcons name="arrow-right" size={24} color="#fff" />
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
  productImage: {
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
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  nextButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.light.tint,
    padding: 16,
    borderRadius: 12,
    marginTop: 30,
  },
  nextButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    marginRight: 8,
  },
});
