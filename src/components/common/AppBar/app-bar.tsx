import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { Heading } from '~/components/ui/Typography';
import { moderateScale } from 'react-native-size-matters';
import { IconButton } from '~/components/ui/Button';
import Icon from '~/components/ui/Icon/icon';
import { theme } from '~/themes';

type AppBarProps = {
  title: string;
  onBack?: () => void;
};

const AppBar = ({ title, onBack }: AppBarProps) => {
  return (
    <View style={styles.container}>
      {onBack ? (
        <IconButton onPress={onBack}>
          <Icon.ArrowLeft
            width={moderateScale(20)}
            height={moderateScale(20)}
            stroke={theme.colors.ink}
          />
        </IconButton>
      ) : (
        <View style={styles.spacer} />
      )}
      <Heading style={styles.title} level="3">
        {title}
      </Heading>
      <View style={styles.spacer} />
    </View>
  );
};

export default AppBar;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing[3],
    paddingVertical: moderateScale(6),
    paddingHorizontal: theme.spacing[1],
    backgroundColor: 'transparent',
  },
  spacer: {
    width: moderateScale(44),
  },
  title: {
    flex: 1,
    textAlign: 'center',
    justifyContent: 'center',
  },
});
