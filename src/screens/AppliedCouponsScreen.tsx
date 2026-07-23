import React from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { useCouponContext } from '../context/CouponContext';
import CouponCard from '../components/CouponCard';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'HomeTabs'>;

const AppliedCouponsScreen = () => {
  const { appliedCoupons, removeCoupon } = useCouponContext();
  const navigation = useNavigation<NavigationProp>();

  if (appliedCoupons.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={styles.emptyText}>No coupons applied in this session.</Text>
        <Text style={styles.subText}>Go to Validator to apply a coupon.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={appliedCoupons}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View>
            <CouponCard 
              coupon={item} 
              onPress={() => navigation.navigate('CouponDetail', { coupon: item })} 
            />
            <TouchableOpacity 
              style={styles.removeBtn}
              onPress={() => removeCoupon(item.code)}
            >
              <Text style={styles.removeText}>Remove Coupon</Text>
            </TouchableOpacity>
          </View>
        )}
        contentContainerStyle={styles.listPadding}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyText: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
    marginBottom: 8,
  },
  subText: {
    fontSize: 14,
    color: '#666',
  },
  listPadding: {
    paddingBottom: 24,
  },
  removeBtn: {
    marginHorizontal: 16,
    marginBottom: 16,
    marginTop: -8,
    alignItems: 'center',
    paddingVertical: 10,
    backgroundColor: '#FCE8E6',
    borderRadius: 8,
  },
  removeText: {
    color: '#D93025',
    fontWeight: 'bold',
  }
});

export default AppliedCouponsScreen;
