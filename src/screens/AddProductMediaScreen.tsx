import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Image, FlatList, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors } from '@/constants/theme';
import { LoadingIndicator } from '@/components/ui';

interface AddProductMediaScreenProps {
  navigation?: any;
  route?: any;
}

export default function AddProductMediaScreen({ navigation, route }: AddProductMediaScreenProps) {
  const productData = route?.params?.productData || {};
  const [loading, setLoading] = useState(false);
  const [images, setImages] = useState<string[]>(productData.images || []);

  const addImage = () => {
    const newImage = 'https://picsum.photos/400/400?random=' + Date.now();
    setImages([...images, newImage]);
  };

  const removeImage = (index: number) => {
    const newImages = [...images];
    newImages.splice(index, 1);
    setImages(newImages);
  };

  const handleNext = () => {
    if (images.length === 0) {
      Alert.alert('Error', 'Please add at least one image');
      return;
    }
    navigation?.navigate('AddProductInventory', { 
      productData: { ...productData, images } 
    });
  };

  if (loading) return <LoadingIndicator fullScreen message="Loading..." />;

  return (
    <ScrollView style={styles.container}>
      <LinearGradient colors={['#667eea', '#764ba2']} style={styles.header}>
        <TouchableOpacity onPress={() => navigation?.goBack()}>
          <MaterialCommunityIcons name="arrow-left" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.title}>Product Media</Text>
        <View style={{ width: 24 }} />
      </LinearGradient>

      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Product Images</Text>
        <Text style={styles.sectionSubtitle}>Add images for your product</Text>

        <TouchableOpacity style={styles.addButton} onPress={addImage}>
          <MaterialCommunityIcons name="plus" size={32} color={Colors.light.tint} />
          <Text style={styles.addButtonText}>Add Image</Text>
        </TouchableOpacity>

        {images.length > 0 && (
          <FlatList
            data={images}
            horizontal
            renderItem={({ item, index }) => (
              <View style={styles.imageContainer}>
                <Image source={{ uri: item }} style={styles.productImage} />
                <TouchableOpacity 
                  style={styles.removeButton}
                  onPress={() => removeImage(index)}
                >
                  <MaterialCommunityIcons name="close" size={16} color="#fff" />
                </TouchableOpacity>
              </View>
            )}
            keyExtractor={(item, index) => index.toString()}
            showsHorizontalScrollIndicator={false}
            style={styles.imageList}
          />
        )}

        <View style={styles.tips}>
          <MaterialCommunityIcons name="information" size={20} color={Colors.light.icon} />
          <Text style={styles.tipsText}>
            Tip: Use high-quality images for better product visibility
          </Text>
        </View>

        <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
          <Text style={styles.nextButtonText}>Next: Inventory</Text>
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
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.light.text,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: Colors.light.icon,
    marginTop: 4,
    marginBottom: 20,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: Colors.light.tint,
    borderStyle: 'dashed',
    borderRadius: 12,
    padding: 30,
  },
  addButtonText: {
    fontSize: 16,
    color: Colors.light.tint,
    marginLeft: 8,
    fontWeight: '600',
  },
  imageList: {
    marginTop: 20,
  },
  imageContainer: {
    marginRight: 12,
    position: 'relative',
  },
  productImage: {
    width: 120,
    height: 120,
    borderRadius: 12,
  },
  removeButton: {
    position: 'absolute',
    top: -8,
    right: -8,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#dc3545',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tips: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.light.background,
    padding: 12,
    borderRadius: 8,
    marginTop: 20,
  },
  tipsText: {
    flex: 1,
    marginLeft: 8,
    fontSize: 12,
    color: Colors.light.icon,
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
