import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, TextInput, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors } from '@/constants/theme';
import { LoadingIndicator, FormInput } from '@/components/ui';
import { productService } from '@/services';

interface AddProductInventoryScreenProps {
  navigation?: any;
  route?: any;
}

export default function AddProductInventoryScreen({ navigation, route }: AddProductInventoryScreenProps) {
  const productData = route?.params?.productData || {};
  const [loading, setLoading] = useState(false);
  const [inventory, setInventory] = useState({
    stock: 0,
    sku: '',
    barcode: '',
    weight: 0,
    dimensions: '',
  });

  const handleSave = async () => {
    try {
      setLoading(true);
      const fullProduct = { ...productData, ...inventory };
      await productService.createProduct(fullProduct);
      Alert.alert('Success', 'Product created successfully!', [
        { text: 'OK', onPress: () => navigation?.navigate('MyProducts') }
      ]);
    } catch (err) {
      Alert.alert('Error', 'Failed to create product');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingIndicator fullScreen message="Creating product..." />;

  return (
    <ScrollView style={styles.container}>
      <LinearGradient colors={['#667eea', '#764ba2']} style={styles.header}>
        <TouchableOpacity onPress={() => navigation?.goBack()}>
          <MaterialCommunityIcons name="arrow-left" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.title}>Inventory Details</Text>
        <View style={{ width: 24 }} />
      </LinearGradient>

      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Stock Information</Text>
        
        <FormInput
          label="Stock Quantity"
          placeholder="Enter stock quantity"
          value={inventory.stock?.toString() || ''}
          onChangeText={(text) => setInventory({ ...inventory, stock: parseInt(text) || 0 })}
          keyboardType="numeric"
        />

        <FormInput
          label="SKU (Stock Keeping Unit)"
          placeholder="Enter SKU"
          value={inventory.sku}
          onChangeText={(text) => setInventory({ ...inventory, sku: text })}
        />

        <FormInput
          label="Barcode"
          placeholder="Enter barcode"
          value={inventory.barcode}
          onChangeText={(text) => setInventory({ ...inventory, barcode: text })}
        />

        <Text style={[styles.sectionTitle, { marginTop: 20 }]}>Shipping Information</Text>

        <FormInput
          label="Weight (kg)"
          placeholder="Enter weight"
          value={inventory.weight?.toString() || ''}
          onChangeText={(text) => setInventory({ ...inventory, weight: parseFloat(text) || 0 })}
          keyboardType="numeric"
        />

        <FormInput
          label="Dimensions (L x W x H)"
          placeholder="e.g., 10 x 5 x 2"
          value={inventory.dimensions}
          onChangeText={(text) => setInventory({ ...inventory, dimensions: text })}
        />

        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveButtonText}>Create Product</Text>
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
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.light.text,
    marginBottom: 16,
  },
  saveButton: {
    backgroundColor: Colors.light.tint,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 30,
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});
