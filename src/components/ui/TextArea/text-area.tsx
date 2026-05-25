import { StyleSheet, TextInput, TextInputProps, View, ViewStyle } from 'react-native';
import React from 'react';
import { moderateScale } from 'react-native-size-matters';
import { Label, Text } from '../Typography';
import { theme } from '~/themes';

type TextAreaProps = {
  value: string;
  onChange: (text: string) => void;
  placeholder?: string;
  label?: string;
  helperText?: string;
  error?: string;
  maxLength?: number;
  rows?: number;
} & TextInputProps;

const TextArea = ({
  value,
  onChange,
  placeholder,
  label,
  helperText,
  error,
  maxLength,
  rows = 5,
  ...rest
}: TextAreaProps) => {
  const hasError = !!error;

  const errorContainerStyle: ViewStyle = {
    borderWidth: 1,
    borderColor: hasError ? theme.colors.danger : theme.colors.line,
  };

  return (
    <View style={styles.container}>
      {label && <Label>{label}</Label>}
      <View style={[styles.inputContainer, errorContainerStyle]}>
        <TextInput
          value={value}
          onChangeText={onChange}
          placeholder={placeholder}
          maxLength={maxLength}
          numberOfLines={rows}
          style={[styles.textInput]}
          textAlignVertical="top"
          multiline
          {...rest}
        />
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

export default TextArea;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
    gap: theme.spacing[2],
  },
  inputContainer: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    paddingVertical: theme.spacing[3],
    paddingHorizontal: theme.spacing[4],
  },
  textInput: {
    height: moderateScale(160),
    paddingTop: 0,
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
