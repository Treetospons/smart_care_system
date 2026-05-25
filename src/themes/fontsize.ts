import { moderateScale } from 'react-native-size-matters';

export const Fontsize = {
  xs: moderateScale(12),
  sm: moderateScale(13),
  base: moderateScale(15),
  md: moderateScale(16),
  lg: moderateScale(18),
  xl: moderateScale(22),
  '2xl': moderateScale(28),
  '3xl': moderateScale(34),
} as const;
