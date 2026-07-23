import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import * as Clipboard from 'expo-clipboard';
import { RootStackParamList } from '../types';
import { formatDate } from '../utils/validation';
import Badge from '../components/Badge';

type DetailRouteProp = RouteProp<RootStackParamList, 'CouponDetail'>;

const CouponDetailScreen = () => {
  const route = useRoute<DetailRouteProp>();
  const { coupon } = route.params;
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async () => {
    await Clipboard.setStringAsync(coupon.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getDiscountTypeStr = () => {
    switch (coupon.discountType) {
      case 'percentage': return 'Percentage Off';
      case 'flat': return 'Flat Discount';
      case 'free_shipping': return 'Free Shipping';
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.card}>
        <View style={styles.header}>
          <Text style={styles.code}>{coupon.code}</Text>
          <Badge status={coupon.status} />
        </View>

        <Text style={styles.description}>{coupon.description}</Text>

        <View style={styles.section}>
          <Text style={styles.label}>Discount Type:</Text>
          <Text style={styles.value}>{getDiscountTypeStr()}</Text>
        </View>

        {coupon.discountType !== 'free_shipping' && (
          <View style={styles.section}>
            <Text style={styles.label}>Discount Value:</Text>
            <Text style={styles.value}>
              {coupon.discountType === 'percentage' ? `${coupon.discountValue}%` : `₹${coupon.discountValue}`}
            </Text>
          </View>
        )}

        <View style={styles.section}>
          <Text style={styles.label}>Minimum Order Value:</Text>
          <Text style={styles.value}>₹{coupon.minOrderValue}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Expiry Date:</Text>
          <Text style={styles.value}>{formatDate(coupon.expiryDate)}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Applicable Categories:</Text>
          <Text style={styles.value}>{coupon.applicableCategories.join(', ')}</Text>
        </View>

        <TouchableOpacity 
          style={[styles.copyBtn, copied && styles.copyBtnSuccess]} 
          onPress={copyToClipboard}
          activeOpacity={0.7}
        >
          <Text style={styles.copyBtnText}>{copied ? 'COPIED!' : 'COPY CODE'}</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  content: {
    padding: 16,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  code: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    letterSpacing: 2,
  },
  description: {
    fontSize: 16,
    color: '#666',
    marginBottom: 24,
  },
  section: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  label: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  value: {
    fontSize: 14,
    color: '#333',
    fontWeight: 'bold',
  },
  copyBtn: {
    backgroundColor: '#0066cc',
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 32,
  },
  copyBtnSuccess: {
    backgroundColor: '#1E8E3E',
  },
  copyBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  }
});

export default CouponDetailScreen;
