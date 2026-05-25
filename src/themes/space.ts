import { moderateScale } from 'react-native-size-matters';

export const Space = {
  '1': moderateScale(4),
  '2': moderateScale(8),
  '3': moderateScale(12),
  '4': moderateScale(16),
  '5': moderateScale(20),
  '6': moderateScale(24),
  '7': moderateScale(32),
  '8': moderateScale(40),
} as const;
