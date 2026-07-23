import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface BadgeProps {
  status: 'active' | 'expired';
}

const Badge: React.FC<BadgeProps> = ({ status }) => {
  const isActive = status === 'active';
  
  return (
    <View style={[styles.container, isActive ? styles.activeBg : styles.expiredBg]}>
      <Text style={[styles.text, isActive ? styles.activeText : styles.expiredText]}>
        {isActive ? 'ACTIVE' : 'EXPIRED'}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  activeBg: {
    backgroundColor: '#E6F4EA',
  },
  expiredBg: {
    backgroundColor: '#FCE8E6',
  },
  text: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  activeText: {
    color: '#1E8E3E',
  },
  expiredText: {
    color: '#D93025',
  }
});

export default Badge;
