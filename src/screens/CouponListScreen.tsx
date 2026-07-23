import React, { useEffect, useState } from 'react';
import { View, FlatList, TextInput, StyleSheet, ActivityIndicator, Text, TouchableOpacity } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { Coupon, RootStackParamList } from '../types';
import { fetchCoupons } from '../api/couponService';
import CouponCard from '../components/CouponCard';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'HomeTabs'>;

const FilterButton = ({ label, active, onPress }: { label: string; active: boolean; onPress: () => void }) => (
  <TouchableOpacity style={[styles.filterBtn, active && styles.filterBtnActive]} onPress={onPress}>
    <Text style={[styles.filterText, active && styles.filterTextActive]}>{label}</Text>
  </TouchableOpacity>
);

const CouponListScreen = () => {
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  
  const navigation = useNavigation<NavigationProp>();

  useEffect(() => {
    loadCoupons();
  }, []);

  const loadCoupons = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchCoupons();
      setCoupons(data);
    } catch (err) {
      setError('Failed to load coupons. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const filteredCoupons = coupons.filter(c => {
    const matchesSearch = c.code.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          c.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterType === 'all' || c.discountType === filterType;
    return matchesSearch && matchesFilter;
  });

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#0066cc" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity style={styles.retryBtn} onPress={loadCoupons}>
          <Text style={styles.retryText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <TextInput 
          style={styles.searchInput}
          placeholder="Search by code or description..."
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>
      
      <View style={styles.filtersContainer}>
        <FilterButton label="All" active={filterType === 'all'} onPress={() => setFilterType('all')} />
        <FilterButton label="Percentage" active={filterType === 'percentage'} onPress={() => setFilterType('percentage')} />
        <FilterButton label="Flat" active={filterType === 'flat'} onPress={() => setFilterType('flat')} />
        <FilterButton label="Free Shipping" active={filterType === 'free_shipping'} onPress={() => setFilterType('free_shipping')} />
      </View>

      {filteredCoupons.length === 0 ? (
        <View style={styles.center}>
          <Text style={styles.emptyText}>No coupons found.</Text>
        </View>
      ) : (
        <FlatList
          data={filteredCoupons}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <CouponCard 
              coupon={item} 
              onPress={() => navigation.navigate('CouponDetail', { coupon: item })} 
            />
          )}
          contentContainerStyle={styles.listPadding}
        />
      )}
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
  },
  searchContainer: {
    padding: 16,
    paddingBottom: 8,
  },
  searchInput: {
    backgroundColor: '#fff',
    height: 44,
    borderRadius: 8,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  filtersContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingBottom: 12,
    gap: 8,
  },
  filterBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: '#e9ecef',
  },
  filterBtnActive: {
    backgroundColor: '#0066cc',
  },
  filterText: {
    fontSize: 12,
    color: '#495057',
  },
  filterTextActive: {
    color: '#fff',
  },
  listPadding: {
    paddingBottom: 24,
  },
  errorText: {
    color: '#d93025',
    marginBottom: 12,
  },
  emptyText: {
    color: '#666',
    fontSize: 16,
  },
  retryBtn: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#0066cc',
    borderRadius: 8,
  },
  retryText: {
    color: '#fff',
    fontWeight: 'bold',
  }
});

export default CouponListScreen;
