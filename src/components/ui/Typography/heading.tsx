import { Text, TextStyle, TextProps } from 'react-native';
import React, { ReactNode } from 'react';
import { theme } from '~/themes';

type HeadingProps = {
  level?: '1' | '2' | '3' | '4';
  children?: ReactNode;
} & TextProps;

const Heading = ({ level = '1', children, style, ...rest }: HeadingProps) => {
  const sizes = {
    '1': theme.sizes['3xl'],
    '2': theme.sizes['2xl'],
    '3': theme.sizes.xl,
    '4': theme.sizes.lg,
  };

  const containerStyles: TextStyle = {
    fontFamily: theme.fonts.ibmPlexSansThaiLooped.bold,
    color: theme.colors.ink,
    letterSpacing: 0,
    includeFontPadding: false,
  };

  return (
    <Text style={[{ fontSize: sizes[level] }, containerStyles, style]} {...rest}>
      {children}
    </Text>
  );
};

export default Heading;
