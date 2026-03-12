import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';

interface WelcomeScreenProps {
  navigation?: any;
}

export default function WelcomeScreen({ navigation }: WelcomeScreenProps) {
  return (
    <LinearGradient colors={['#667eea', '#764ba2', '#6B8DD6']} style={styles.container}>
      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <MaterialCommunityIcons name="shopping" size={120} color="#fff" />
        </View>
        
        <Text style={styles.title}>Vant Shop</Text>
        <Text style={styles.subtitle}>Your Ultimate E-Commerce Admin</Text>

        <View style={styles.features}>
          <View style={styles.featureItem}>
            <MaterialCommunityIcons name="package-variant" size={32} color="#fff" />
            <Text style={styles.featureText}>Manage Products</Text>
          </View>
          <View style={styles.featureItem}>
            <MaterialCommunityIcons name="cart" size={32} color="#fff" />
            <Text style={styles.featureText}>Track Orders</Text>
          </View>
          <View style={styles.featureItem}>
            <MaterialCommunityIcons name="account-group" size={32} color="#fff" />
            <Text style={styles.featureText}>User Management</Text>
          </View>
        </View>

        <View style={styles.buttons}>
          <TouchableOpacity 
            style={styles.getStartedButton}
            onPress={() => navigation?.navigate('Login')}
          >
            <Text style={styles.getStartedText}>Get Started</Text>
            <MaterialCommunityIcons name="arrow-right" size={24} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  iconContainer: {
    marginBottom: 40,
  },
  title: {
    fontSize: 42,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 18,
    color: 'rgba(255,255,255,0.8)',
    marginBottom: 60,
  },
  features: {
    width: '100%',
    marginBottom: 60,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.15)',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  featureText: {
    fontSize: 18,
    color: '#fff',
    marginLeft: 16,
  },
  buttons: {
    width: '100%',
  },
  getStartedButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
    padding: 18,
    borderRadius: 30,
  },
  getStartedText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#667eea',
    marginRight: 8,
  },
});
