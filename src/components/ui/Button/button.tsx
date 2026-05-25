import { TextStyle, TouchableOpacity, TouchableOpacityProps, ViewStyle } from 'react-native';
import React, { ReactNode } from 'react';
import { theme } from '~/themes';
import { Label } from '../Typography';

type ButtonProps = {
  variant?: 'primary' | 'secondary' | 'ghost' | 'dark';
  title: string;
  titleStyle?: TextStyle;
  disabled?: boolean;
  children?: ReactNode;
  onPress?: () => void;
  size?: 'sm' | 'md' | 'lg';
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
} & TouchableOpacityProps;

const Button = ({
  variant = 'primary',
  title,
  disabled = false,
  children,
  onPress,
  style,
  titleStyle,
  size = 'md',
  leftIcon,
  rightIcon,
  ...rest
}: ButtonProps) => {
  const conatinerStyles: ViewStyle = {
    flexDirection: 'row',
    borderRadius: theme.radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    opacity: disabled ? 0.85 : 1,
  };

  const variantStyles: Record<string, ViewStyle> = {
    primary: {
      backgroundColor: disabled ? '#E9C7BD' : theme.colors.accent,
    },
    secondary: {
      backgroundColor: disabled ? '#EFE9DE' : theme.colors.primarySoft,
    },
    ghost: {
      backgroundColor: 'transparent',
    },
    dark: {
      backgroundColor: disabled ? '#C8C8C8' : theme.colors.ink,
    },
  };

  const sizeStyles: Record<string, ViewStyle> = {
    sm: {
      paddingVertical: theme.spacing[1],
      paddingHorizontal: theme.spacing[2],
    },
    md: {
      paddingVertical: theme.spacing[2],
      paddingHorizontal: theme.spacing[3],
    },
    lg: {
      paddingVertical: theme.spacing[3],
      paddingHorizontal: theme.spacing[4],
    },
  };

  const titleStyles: Record<string, TextStyle> = {
    primary: {
      color: '#FFFFFF',
    },
    secondary: {
      color: disabled ? '#A99F8E' : theme.colors.primaryDeep,
    },
    ghost: {
      color: disabled ? theme.colors.muted : theme.colors.inkSoft,
    },
    dark: {
      color: '#FFFFFF',
    },
  };

  const titleSizeStyles: Record<string, TextStyle> = {
    sm: {
      fontSize: theme.sizes.sm,
    },
    md: {
      fontSize: theme.sizes.md,
    },
    lg: {
      fontSize: theme.sizes.lg,
    },
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      style={[conatinerStyles, variantStyles[variant], sizeStyles[size], style]}
      {...rest}>
      {leftIcon}
      {children ? (
        children
      ) : (
        <Label
          style={[titleStyles[variant], titleSizeStyles[size], titleStyle]}
          numberOfLines={1}
          lineBreakMode="tail">
          {title}
        </Label>
      )}
      {rightIcon}
    </TouchableOpacity>
  );
};

export default Button;
