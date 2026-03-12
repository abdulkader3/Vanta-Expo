import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { Colors } from '@/constants/theme';

interface ProductFilterBarProps {
  selectedFilter: string;
  onFilterChange: (filter: string) => void;
  filters?: string[];
}

export const ProductFilterBar: React.FC<ProductFilterBarProps> = ({
  selectedFilter,
  onFilterChange,
  filters = ['All', 'Active', 'Pending', 'Rejected'],
}) => {
  return (
    <ScrollView 
      horizontal 
      showsHorizontalScrollIndicator={false}
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      {filters.map((filter) => (
        <TouchableOpacity
          key={filter}
          style={[
            styles.chip,
            selectedFilter === filter && styles.chipSelected,
          ]}
          onPress={() => onFilterChange(filter)}
        >
          <Text style={[
            styles.chipText,
            selectedFilter === filter && styles.chipTextSelected,
          ]}>
            {filter}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    maxHeight: 50,
  },
  content: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: Colors.light.background,
    borderWidth: 1,
    borderColor: Colors.light.icon,
    marginRight: 8,
  },
  chipSelected: {
    backgroundColor: Colors.light.tint,
    borderColor: Colors.light.tint,
  },
  chipText: {
    fontSize: 14,
    color: Colors.light.text,
  },
  chipTextSelected: {
    color: '#fff',
    fontWeight: '600',
  },
});
