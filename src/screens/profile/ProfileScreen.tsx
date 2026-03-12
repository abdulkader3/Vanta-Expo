import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors } from '@/constants/theme';
import { LogoutButton } from '@/components/ui';
import { useAuth } from '@/context/AuthContext';

interface ProfileScreenProps {
  navigation?: any;
}

export default function ProfileScreen({ navigation }: ProfileScreenProps) {
  const { user } = useAuth();

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Image 
          source={{ uri: user?.avatar || 'https://via.placeholder.com/120' }} 
          style={styles.avatar}
        />
        <Text style={styles.name}>{user?.username || 'User'}</Text>
        <Text style={styles.email}>{user?.email || 'user@example.com'}</Text>
      </View>

      <View style={styles.content}>
        <TouchableOpacity 
          style={styles.menuItem}
          onPress={() => navigation?.navigate('EditProfile')}
        >
          <MaterialCommunityIcons name="pencil" size={24} color={Colors.light.tint} />
          <Text style={styles.menuItemText}>Edit Profile</Text>
          <MaterialCommunityIcons name="chevron-right" size={24} color={Colors.light.icon} />
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.menuItem}
          onPress={() => navigation?.navigate('ChangePassword')}
        >
          <MaterialCommunityIcons name="lock" size={24} color={Colors.light.tint} />
          <Text style={styles.menuItemText}>Change Password</Text>
          <MaterialCommunityIcons name="chevron-right" size={24} color={Colors.light.icon} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem}>
          <MaterialCommunityIcons name="bell" size={24} color={Colors.light.tint} />
          <Text style={styles.menuItemText}>Notifications</Text>
          <MaterialCommunityIcons name="chevron-right" size={24} color={Colors.light.icon} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem}>
          <MaterialCommunityIcons name="help-circle" size={24} color={Colors.light.tint} />
          <Text style={styles.menuItemText}>Help & Support</Text>
          <MaterialCommunityIcons name="chevron-right" size={24} color={Colors.light.icon} />
        </TouchableOpacity>

        <LogoutButton onPress={() => navigation?.navigate('Login')} />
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
    alignItems: 'center',
    padding: 32,
    paddingTop: 60,
    backgroundColor: Colors.light.tint,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
  },
  name: {
    fontSize: 24,
    fontWeight: '700',
    color: '#fff',
    marginTop: 16,
  },
  email: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 4,
  },
  content: {
    padding: 16,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.light.background,
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
  },
  menuItemText: {
    flex: 1,
    fontSize: 16,
    color: Colors.light.text,
    marginLeft: 12,
  },
});
