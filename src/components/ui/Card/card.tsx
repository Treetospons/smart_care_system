import { TouchableOpacity, TouchableOpacityProps, ViewStyle } from 'react-native';
import React, { ReactNode } from 'react';
import { theme } from '~/themes';
import { moderateScale } from 'react-native-size-matters';

type CardProps = {
  children?: ReactNode;
  onPress?: () => void;
} & TouchableOpacityProps;

const Card = ({ children, onPress, style, ...rest }: CardProps) => {
  const containerStyles: ViewStyle = {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius['2xl'],
    padding: moderateScale(18),
  };

  return (
    <TouchableOpacity
      style={[containerStyles, style]}
      {...rest}
      onPress={onPress}
      disabled={!onPress}>
      {children}
    </TouchableOpacity>
  );
};

export default Card;
