import { Coupon } from '../types';
import { mockCoupons } from './mockData';

export const fetchCoupons = (): Promise<Coupon[]> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Simulate network request success
      resolve(mockCoupons);
      
      // To simulate an error, uncomment below:
      // reject(new Error('Failed to fetch coupons'));
    }, 1000);
  });
};
