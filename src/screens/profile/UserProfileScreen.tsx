import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors } from '@/constants/theme';
import { LogoutButton } from '@/components/ui';
import { useAuth } from '@/context/AuthContext';

interface UserProfileScreenProps {
  navigation?: any;
}

export default function UserProfileScreen({ navigation }: UserProfileScreenProps) {
  const { user } = useAuth();

  const menuItems = [
    { title: 'My Profile', icon: 'account', screen: 'Profile' },
    { title: 'Edit Profile', icon: 'pencil', screen: 'EditProfile' },
    { title: 'Change Password', icon: 'lock', screen: 'ChangePassword' },
    { title: 'My Products', icon: 'package-variant', screen: 'MyProducts' },
    { title: 'Orders', icon: 'cart', screen: 'OrdersList' },
    { title: 'Settings', icon: 'cog', screen: 'Settings' },
    { title: 'Help & Support', icon: 'help-circle', screen: 'Help' },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Image 
          source={{ uri: user?.avatar || 'https://via.placeholder.com/100' }} 
          style={styles.avatar}
        />
        <Text style={styles.name}>{user?.username || 'User'}</Text>
        <Text style={styles.email}>{user?.email || 'user@example.com'}</Text>
        <View style={styles.roleBadge}>
          <Text style={styles.roleText}>{user?.role || 'user'}</Text>
        </View>
      </View>

      <View style={styles.content}>
        {menuItems.map((item) => (
          <TouchableOpacity 
            key={item.title} 
            style={styles.menuItem}
            onPress={() => navigation?.navigate(item.screen)}
          >
            <MaterialCommunityIcons name={item.icon as any} size={24} color={Colors.light.tint} />
            <Text style={styles.menuItemText}>{item.title}</Text>
            <MaterialCommunityIcons name="chevron-right" size={24} color={Colors.light.icon} />
          </TouchableOpacity>
        ))}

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
    padding: 24,
    paddingTop: 60,
    backgroundColor: Colors.light.tint,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 4,
    borderColor: '#fff',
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
  roleBadge: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 12,
    marginTop: 12,
  },
  roleText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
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
