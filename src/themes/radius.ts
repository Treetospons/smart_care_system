import { moderateScale } from 'react-native-size-matters';

export const Radius = {
  sm: moderateScale(10),
  md: moderateScale(16),
  lg: moderateScale(22),
  xl: moderateScale(28),
  '2xl': moderateScale(32),
  pill: moderateScale(999),
} as const;
