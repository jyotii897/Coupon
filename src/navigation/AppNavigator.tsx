import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';

import CouponListScreen from '../screens/CouponListScreen';
import CouponDetailScreen from '../screens/CouponDetailScreen';
import CouponValidatorScreen from '../screens/CouponValidatorScreen';
import AppliedCouponsScreen from '../screens/AppliedCouponsScreen';

import { RootStackParamList, BottomTabParamList } from '../types';

const Tab = createBottomTabNavigator<BottomTabParamList>();
const Stack = createNativeStackNavigator<RootStackParamList>();

const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#0066cc' },
        headerTintColor: '#fff',
        tabBarActiveTintColor: '#0066cc',
        tabBarInactiveTintColor: 'gray',
        headerTitleAlign: 'center',
      }}
    >
      <Tab.Screen 
        name="CouponList" 
        component={CouponListScreen} 
        options={{ title: 'Explore Coupons', tabBarLabel: 'Coupons' }} 
      />
      <Tab.Screen 
        name="CouponValidator" 
        component={CouponValidatorScreen} 
        options={{ title: 'Validate Coupon', tabBarLabel: 'Validate' }} 
      />
      <Tab.Screen 
        name="AppliedCoupons" 
        component={AppliedCouponsScreen} 
        options={{ title: 'Applied Coupons', tabBarLabel: 'Applied' }} 
      />
    </Tab.Navigator>
  );
};

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen 
          name="HomeTabs" 
          component={TabNavigator} 
          options={{ headerShown: false }} 
        />
        <Stack.Screen 
          name="CouponDetail" 
          component={CouponDetailScreen} 
          options={{ 
            title: 'Coupon Details',
            headerBackTitle: 'Back'
          }} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
