import { Text as RNText, TextStyle, TextProps as RNTextProps } from 'react-native';
import React, { ReactNode } from 'react';
import { theme } from '~/themes';

type TextProps = {
  size?: keyof typeof theme.sizes;
  muted?: boolean;
  children?: ReactNode;
} & RNTextProps;

const Text = ({ size = 'base', muted = false, children, style, ...rest }: TextProps) => {
  const containerStyles: TextStyle = {
    fontFamily: theme.fonts.ibmPlexSansThaiLooped.regular,
    color: muted ? theme.colors.inkSoft : theme.colors.ink,
    includeFontPadding: false,
  };

  return (
    <RNText style={[{ fontSize: theme.sizes[size] }, containerStyles, style]} {...rest}>
      {children}
    </RNText>
  );
};

export default Text;
