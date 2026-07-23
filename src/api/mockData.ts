import { Coupon } from '../types';

export const mockCoupons: Coupon[] = [
  {
    id: '1',
    code: 'SAVE20',
    description: 'Get 20% off on all items',
    discountType: 'percentage',
    discountValue: 20,
    expiryDate: new Date(Date.now() + 86400000 * 7).toISOString(), // 7 days from now
    minOrderValue: 500,
    status: 'active',
    applicableCategories: ['All Courses', 'E-books'],
  },
  {
    id: '2',
    code: 'FLAT100',
    description: 'Flat ₹100 off on your next purchase',
    discountType: 'flat',
    discountValue: 100,
    expiryDate: new Date(Date.now() + 86400000 * 30).toISOString(),
    minOrderValue: 1000,
    status: 'active',
    applicableCategories: ['Science only', 'Maths only'],
  },
  {
    id: '3',
    code: 'FREESHIP',
    description: 'Free shipping on orders above ₹1500',
    discountType: 'free_shipping',
    discountValue: 0,
    expiryDate: new Date(Date.now() + 86400000 * 2).toISOString(),
    minOrderValue: 1500,
    status: 'active',
    applicableCategories: ['All Courses'],
  },
  {
    id: '4',
    code: 'EXPIRED50',
    description: '50% off holiday special',
    discountType: 'percentage',
    discountValue: 50,
    expiryDate: new Date(Date.now() - 86400000).toISOString(), // 1 day ago
    minOrderValue: 2000,
    status: 'expired',
    applicableCategories: ['Holiday Special'],
  }
];
