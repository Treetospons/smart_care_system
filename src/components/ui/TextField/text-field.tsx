import { StyleSheet, TextInput, TextInputProps, View, ViewStyle } from 'react-native';
import React, { ReactNode } from 'react';
import { moderateScale } from 'react-native-size-matters';
import { Label, Text } from '../Typography';
import { theme } from '~/themes';

type TextFieldProps = {
  value: string;
  onChange: (...event: any[]) => void;
  placeholder?: string;
  label?: string;
  helperText?: string;
  error?: string;
  maxLength?: number;
  leftSlot?: ReactNode;
  rightSlot?: ReactNode;
} & TextInputProps;

const TextField = ({
  value,
  onChange,
  placeholder,
  label,
  helperText,
  error,
  maxLength,
  leftSlot,
  rightSlot,
  ...rest
}: TextFieldProps) => {
  const hasError = !!error;

  const errorContainerStyle: ViewStyle = {
    borderWidth: 1,
    borderColor: hasError ? theme.colors.danger : theme.colors.line,
  };

  return (
    <View style={styles.container}>
      {label && <Label>{label}</Label>}
      <View style={[styles.inputContainer, errorContainerStyle]}>
        {leftSlot}
        <TextInput
          value={value}
          onChangeText={onChange}
          placeholder={placeholder}
          maxLength={maxLength}
          style={[styles.textInput]}
          {...rest}
        />
        {rightSlot}
      </View>
      {(helperText || error) && (
        <Text
          style={[
            styles.helperContainer,
            { color: hasError ? theme.colors.danger : theme.colors.inkSoft },
          ]}>
          {error || helperText}
        </Text>
      )}
    </View>
  );
};

export default TextField;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'column',
    gap: theme.spacing[2],
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: moderateScale(48),
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    paddingHorizontal: theme.spacing[4],
    paddingVertical: theme.spacing[2],
    position: 'relative',
  },
  textInput: {
    flex: 1,
    width: 'auto',
    paddingVertical: 0,
    backgroundColor: 'transparent',
    fontFamily: theme.fonts.ibmPlexSansThaiLooped.medium,
    fontSize: theme.sizes.md,
    color: theme.colors.ink,
    borderRadius: theme.radius.lg,
    includeFontPadding: false,
  },
  helperContainer: {
    fontFamily: theme.fonts.ibmPlexSansThaiLooped.regular,
    fontSize: theme.sizes.sm,
    paddingLeft: moderateScale(6),
    alignItems: 'center',
    gap: moderateScale(6),
  },
});
