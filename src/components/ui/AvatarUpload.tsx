import React from 'react';
import { View, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors } from '@/constants/theme';

interface AvatarUploadProps {
  image?: string;
  onPress: () => void;
  size?: number;
}

export const AvatarUpload: React.FC<AvatarUploadProps> = ({ 
  image, 
  onPress,
  size = 100 
}) => {
  return (
    <TouchableOpacity style={[styles.container, { width: size, height: size }]} onPress={onPress}>
      {image ? (
        <Image source={{ uri: image }} style={[styles.image, { width: size, height: size }]} />
      ) : (
        <View style={[styles.placeholder, { width: size, height: size }]}>
          <MaterialCommunityIcons name="camera-plus" size={32} color={Colors.light.icon} />
        </View>
      )}
      <View style={styles.editIcon}>
        <MaterialCommunityIcons name="pencil" size={16} color="#fff" />
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    alignSelf: 'center',
  },
  image: {
    borderRadius: 100,
  },
  placeholder: {
    borderRadius: 100,
    backgroundColor: Colors.light.background,
    borderWidth: 2,
    borderColor: Colors.light.icon,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
  },
  editIcon: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: Colors.light.tint,
    borderRadius: 12,
    padding: 6,
  },
});
