import { TouchableOpacity, TouchableOpacityProps, ViewStyle } from 'react-native';
import React, { ReactNode } from 'react';
import { theme } from '~/themes';
import { moderateScale } from 'react-native-size-matters';

type IconButtonProps = {
  tone?: 'ghost' | 'soft' | 'accent';
  disabled?: boolean;
  children?: ReactNode;
  onPress?: () => void;
  size?: number;
} & TouchableOpacityProps;

const IconButton = ({
  tone = 'ghost',
  disabled = false,
  children,
  onPress,
  style,
  size = moderateScale(44),
  ...rest
}: IconButtonProps) => {
  const conatinerStyles: ViewStyle = {
    width: size,
    height: size,
    borderRadius: theme.radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    opacity: disabled ? 0.85 : 1,
  };

  const toneStyles: Record<string, ViewStyle> = {
    ghost: {
      backgroundColor: theme.colors.surface,
    },
    soft: {
      backgroundColor: theme.colors.primarySoft,
    },
    accent: {
      backgroundColor: theme.colors.accent,
    },
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      style={[conatinerStyles, toneStyles[tone], style]}
      {...rest}>
      {children}
    </TouchableOpacity>
  );
};

export default IconButton;
