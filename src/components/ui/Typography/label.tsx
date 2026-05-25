import { Text, TextStyle, TextProps } from 'react-native';
import React, { ReactNode } from 'react';
import { theme } from '~/themes';
import { moderateScale } from 'react-native-size-matters';

type LabelProps = {
  children?: ReactNode;
} & TextProps;

const Label = ({ children, style, ...rest }: LabelProps) => {
  const containerStyles: TextStyle = {
    fontFamily: theme.fonts.ibmPlexSansThaiLooped.semiBold,
    fontSize: theme.sizes.sm,
    color: theme.colors.inkSoft,
    letterSpacing: moderateScale(0.5),
    includeFontPadding: false,
  };

  return (
    <Text style={[containerStyles, style]} {...rest}>
      {children}
    </Text>
  );
};

export default Label;
