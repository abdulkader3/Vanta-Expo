import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors } from '@/constants/theme';
import { LoadingIndicator, FormInput, AvatarUpload, CoverImageUpload } from '@/components/ui';
import { authService } from '@/services';
import { useAuth } from '@/context/AuthContext';

interface EditProfileScreenProps {
  navigation?: any;
}

export default function EditProfileScreen({ navigation }: EditProfileScreenProps) {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [username, setUsername] = useState(user?.username || '');
  const [email, setEmail] = useState(user?.email || '');
  const [avatar, setAvatar] = useState(user?.avatar);
  const [coverImage, setCoverImage] = useState(user?.coverImage);

  const handleSave = async () => {
    if (!username || !email) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }
    try {
      setLoading(true);
      await authService.changeDetails({ username, email, avatar, coverImage });
      Alert.alert('Success', 'Profile updated successfully!');
      navigation?.goBack();
    } catch (err) {
      Alert.alert('Error', 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const handleAvatarPick = () => {
    setAvatar('https://picsum.photos/200?random=' + Date.now());
  };

  const handleCoverPick = () => {
    setCoverImage('https://picsum.photos/800/300?random=' + Date.now());
  };

  if (loading) return <LoadingIndicator fullScreen message="Saving..." />;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation?.goBack()}>
          <MaterialCommunityIcons name="arrow-left" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.title}>Edit Profile</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.coverSection}>
        <CoverImageUpload image={coverImage} onPress={handleCoverPick} height={150} />
        <View style={styles.avatarWrapper}>
          <AvatarUpload image={avatar} onPress={handleAvatarPick} size={100} />
        </View>
      </View>

      <View style={styles.content}>
        <FormInput
          label="Username *"
          placeholder="Enter username"
          value={username}
          onChangeText={setUsername}
        />

        <FormInput
          label="Email *"
          placeholder="Enter email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />

        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveButtonText}>Save Changes</Text>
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
  coverSection: {
    position: 'relative',
    marginBottom: 60,
  },
  avatarWrapper: {
    position: 'absolute',
    bottom: -50,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  content: {
    padding: 16,
    paddingTop: 60,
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
