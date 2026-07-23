import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Keyboard, ActivityIndicator } from 'react-native';
import { validateCoupon, ValidationResult, formatCurrency } from '../utils/validation';
import { fetchCoupons } from '../api/couponService';
import { Coupon } from '../types';
import { useCouponContext } from '../context/CouponContext';

const CouponValidatorScreen = () => {
  const [code, setCode] = useState('');
  const [cartTotalStr, setCartTotalStr] = useState('');
  const [result, setResult] = useState<ValidationResult | null>(null);
  
  const [availableCoupons, setAvailableCoupons] = useState<Coupon[]>([]);
  const [loading, setLoading] = useState(true);

  const { applyCoupon } = useCouponContext();

  useEffect(() => {
    // Load coupons to validate against
    fetchCoupons().then(data => {
      setAvailableCoupons(data);
      setLoading(false);
    });
  }, []);

  const handleValidate = () => {
    Keyboard.dismiss();
    setResult(null);

    if (!code.trim()) {
      setResult({ isValid: false, message: 'Please enter a coupon code.' });
      return;
    }

    const cartTotal = parseFloat(cartTotalStr);
    if (isNaN(cartTotal) || cartTotal <= 0) {
      setResult({ isValid: false, message: 'Please enter a valid cart total.' });
      return;
    }

    const validation = validateCoupon(code, cartTotal, availableCoupons);
    setResult(validation);

    if (validation.isValid) {
      const coupon = availableCoupons.find(c => c.code.toUpperCase() === code.toUpperCase());
      if (coupon) applyCoupon(coupon);
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#0066cc" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Validate Coupon</Text>
      
      <View style={styles.inputGroup}>
        <Text style={styles.label}>Coupon Code</Text>
        <TextInput 
          style={styles.input}
          placeholder="e.g. SAVE20"
          value={code}
          onChangeText={setCode}
          autoCapitalize="characters"
        />
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>Cart Total (₹)</Text>
        <TextInput 
          style={styles.input}
          placeholder="e.g. 1500"
          value={cartTotalStr}
          onChangeText={setCartTotalStr}
          keyboardType="numeric"
        />
      </View>

      <TouchableOpacity style={styles.btn} onPress={handleValidate}>
        <Text style={styles.btnText}>VALIDATE</Text>
      </TouchableOpacity>

      {result && (
        <View style={[styles.resultCard, result.isValid ? styles.resultValid : styles.resultInvalid]}>
          <Text style={[styles.resultMsg, result.isValid ? styles.msgValid : styles.msgInvalid]}>
            {result.message}
          </Text>
          
          {result.isValid && result.discountAmount !== undefined && result.finalPrice !== undefined && (
            <View style={styles.priceDetails}>
              <View style={styles.priceRow}>
                <Text style={styles.priceLabel}>Discount Applied:</Text>
                <Text style={styles.discountAmount}>-{formatCurrency(result.discountAmount)}</Text>
              </View>
              <View style={styles.priceRow}>
                <Text style={styles.priceLabel}>Final Price:</Text>
                <Text style={styles.finalPrice}>{formatCurrency(result.finalPrice)}</Text>
              </View>
            </View>
          )}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 24,
    color: '#333',
  },
  inputGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
    fontWeight: '500',
  },
  input: {
    height: 50,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 16,
    fontSize: 16,
    backgroundColor: '#f8f9fa',
  },
  btn: {
    backgroundColor: '#0066cc',
    height: 50,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
  },
  btnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  resultCard: {
    marginTop: 32,
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
  },
  resultValid: {
    backgroundColor: '#E6F4EA',
    borderColor: '#CEEAD6',
  },
  resultInvalid: {
    backgroundColor: '#FCE8E6',
    borderColor: '#FAD2CF',
  },
  resultMsg: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  msgValid: {
    color: '#1E8E3E',
  },
  msgInvalid: {
    color: '#D93025',
  },
  priceDetails: {
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.05)',
    paddingTop: 12,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  priceLabel: {
    fontSize: 14,
    color: '#555',
  },
  discountAmount: {
    fontSize: 14,
    color: '#1E8E3E',
    fontWeight: 'bold',
  },
  finalPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  }
});

export default CouponValidatorScreen;
