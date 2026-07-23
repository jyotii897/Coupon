export interface Coupon {
  id: string;
  code: string;
  description: string;
  discountType: 'percentage' | 'flat' | 'free_shipping';
  discountValue: number; // e.g. 20 for 20% or 100 for ₹100
  expiryDate: string; // ISO date string
  minOrderValue: number;
  status: 'active' | 'expired';
  applicableCategories: string[];
}

export type RootStackParamList = {
  HomeTabs: undefined;
  CouponDetail: { coupon: Coupon };
};

export type BottomTabParamList = {
  CouponList: undefined;
  CouponValidator: undefined;
  AppliedCoupons: undefined;
};
