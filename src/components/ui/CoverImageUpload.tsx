import React from 'react';
import { View, Image, TouchableOpacity, StyleSheet, Text, Dimensions } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors } from '@/constants/theme';

interface CoverImageUploadProps {
  image?: string;
  onPress: () => void;
  height?: number;
}

const { width } = Dimensions.get('window');

export const CoverImageUpload: React.FC<CoverImageUploadProps> = ({ 
  image, 
  onPress,
  height = 200 
}) => {
  return (
    <TouchableOpacity style={[styles.container, { height }]} onPress={onPress}>
      {image ? (
        <Image source={{ uri: image }} style={[styles.image, { height }]} />
      ) : (
        <View style={[styles.placeholder, { height }]}>
          <MaterialCommunityIcons name="image-plus" size={48} color={Colors.light.icon} />
          <Text style={styles.text}>Upload Cover Image</Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    position: 'relative',
  },
  image: {
    width: '100%',
    resizeMode: 'cover',
  },
  placeholder: {
    width: '100%',
    backgroundColor: Colors.light.background,
    borderWidth: 2,
    borderColor: Colors.light.icon,
    borderStyle: 'dashed',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    marginTop: 8,
    fontSize: 14,
    color: Colors.light.icon,
  },
});
