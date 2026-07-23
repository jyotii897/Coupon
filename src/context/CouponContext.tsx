import React, { createContext, useState, useContext, ReactNode } from 'react';
import { Coupon } from '../types';

interface CouponContextProps {
  appliedCoupons: Coupon[];
  applyCoupon: (coupon: Coupon) => void;
  removeCoupon: (couponCode: string) => void;
  isCouponApplied: (couponCode: string) => boolean;
}

const CouponContext = createContext<CouponContextProps | undefined>(undefined);

export const CouponProvider = ({ children }: { children: ReactNode }) => {
  const [appliedCoupons, setAppliedCoupons] = useState<Coupon[]>([]);

  const applyCoupon = (coupon: Coupon) => {
    setAppliedCoupons(prev => {
      // Avoid duplicate applications
      if (prev.find(c => c.code === coupon.code)) return prev;
      return [...prev, coupon];
    });
  };

  const removeCoupon = (couponCode: string) => {
    setAppliedCoupons(prev => prev.filter(c => c.code !== couponCode));
  };

  const isCouponApplied = (couponCode: string) => {
    return appliedCoupons.some(c => c.code === couponCode);
  };

  return (
    <CouponContext.Provider value={{ appliedCoupons, applyCoupon, removeCoupon, isCouponApplied }}>
      {children}
    </CouponContext.Provider>
  );
};

export const useCouponContext = () => {
  const context = useContext(CouponContext);
  if (!context) {
    throw new Error('useCouponContext must be used within a CouponProvider');
  }
  return context;
};
