import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AppNavigator from './src/navigation/AppNavigator';
import { CouponProvider } from './src/context/CouponContext';

export default function App() {
  return (
    <SafeAreaProvider>
      <CouponProvider>
        <AppNavigator />
      </CouponProvider>
    </SafeAreaProvider>
  );
}
