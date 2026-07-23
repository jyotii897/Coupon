import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Coupon } from '../types';
import { formatDate } from '../utils/validation';
import Badge from './Badge';

interface CouponCardProps {
  coupon: Coupon;
  onPress: () => void;
}

const CouponCard: React.FC<CouponCardProps> = ({ coupon, onPress }) => {
  const getDiscountText = () => {
    if (coupon.discountType === 'percentage') return `${coupon.discountValue}% OFF`;
    if (coupon.discountType === 'flat') return `₹${coupon.discountValue} OFF`;
    return 'FREE SHIPPING';
  };

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      <View style={styles.header}>
        <Text style={styles.code}>{coupon.code}</Text>
        <Badge status={coupon.status} />
      </View>
      <Text style={styles.discountText}>{getDiscountText()}</Text>
      <Text style={styles.description}>{coupon.description}</Text>
      <View style={styles.footer}>
        <Text style={styles.expiry}>Expires: {formatDate(coupon.expiryDate)}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginVertical: 8,
    marginHorizontal: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#f0f0f0'
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  code: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    letterSpacing: 1,
  },
  discountText: {
    fontSize: 22,
    fontWeight: '800',
    color: '#E63946',
    marginBottom: 4,
  },
  description: {
    fontSize: 14,
    color: '#666',
    marginBottom: 12,
  },
  footer: {
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    paddingTop: 8,
  },
  expiry: {
    fontSize: 12,
    color: '#999',
  }
});

export default CouponCard;
