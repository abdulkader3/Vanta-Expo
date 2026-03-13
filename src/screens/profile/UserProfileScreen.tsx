import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Image, Alert } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Colors } from '@/constants/theme';
import { LogoutButton } from '@/components/ui';
import { useAuth } from '@/context/AuthContext';

export default function UserProfileScreen() {
  const router = useRouter();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Logout', 
          style: 'destructive',
          onPress: async () => {
            await logout();
            router.replace('/login');
          }
        },
      ]
    );
  };

  const menuItems = [
    { title: 'My Profile', icon: 'account', action: () => Alert.alert('Coming Soon', 'My Profile coming soon!') },
    { title: 'Edit Profile', icon: 'pencil', action: () => Alert.alert('Coming Soon', 'Edit Profile coming soon!') },
    { title: 'Change Password', icon: 'lock', action: () => Alert.alert('Coming Soon', 'Change Password coming soon!') },
    { title: 'My Products', icon: 'package-variant', action: () => Alert.alert('Coming Soon', 'My Products coming soon!') },
    { title: 'Orders', icon: 'cart', action: () => Alert.alert('Coming Soon', 'Orders coming soon!') },
    { title: 'Settings', icon: 'cog', action: () => Alert.alert('Coming Soon', 'Settings coming soon!') },
    { title: 'Help & Support', icon: 'help-circle', action: () => Alert.alert('Coming Soon', 'Help & Support coming soon!') },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Image 
          source={{ uri: user?.avatar || user?.coverImage || 'https://via.placeholder.com/100' }} 
          style={styles.avatar}
        />
        <Text style={styles.name}>{user?.fullName || user?.userName || 'User'}</Text>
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
            onPress={item.action}
          >
            <MaterialCommunityIcons name={item.icon as any} size={24} color={Colors.light.tint} />
            <Text style={styles.menuItemText}>{item.title}</Text>
            <MaterialCommunityIcons name="chevron-right" size={24} color={Colors.light.icon} />
          </TouchableOpacity>
        ))}

        <LogoutButton onPress={handleLogout} />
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
