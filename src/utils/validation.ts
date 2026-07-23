import { Coupon } from '../types';

export interface ValidationResult {
  isValid: boolean;
  message: string;
  discountAmount?: number;
  finalPrice?: number;
}

export const validateCoupon = (couponCode: string, cartTotal: number, availableCoupons: Coupon[]): ValidationResult => {
  const coupon = availableCoupons.find(c => c.code.toUpperCase() === couponCode.toUpperCase());

  if (!coupon) {
    return { isValid: false, message: 'Invalid coupon code.' };
  }

  if (coupon.status === 'expired' || new Date(coupon.expiryDate).getTime() < Date.now()) {
    return { isValid: false, message: 'This coupon has expired.' };
  }

  if (cartTotal < coupon.minOrderValue) {
    return { isValid: false, message: `Cart total must be at least ₹${coupon.minOrderValue} to use this coupon.` };
  }

  let discountAmount = 0;
  if (coupon.discountType === 'percentage') {
    discountAmount = (cartTotal * coupon.discountValue) / 100;
  } else if (coupon.discountType === 'flat') {
    discountAmount = coupon.discountValue;
  } else if (coupon.discountType === 'free_shipping') {
    // Assuming a fixed shipping cost for simplicity, or just discounting 0 but showing valid
    // For this mock, let's say shipping was ₹50, so the discount is 50.
    discountAmount = 50; 
  }

  // Ensure discount doesn't exceed cart total
  discountAmount = Math.min(discountAmount, cartTotal);
  
  const finalPrice = cartTotal - discountAmount;

  return {
    isValid: true,
    message: 'Coupon applied successfully!',
    discountAmount,
    finalPrice
  };
};

export const formatCurrency = (amount: number) => {
  return `₹${amount.toFixed(2)}`;
};

export const formatDate = (isoString: string) => {
  const date = new Date(isoString);
  return date.toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' });
};
