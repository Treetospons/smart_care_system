import { StyleSheet, View } from 'react-native';
import React from 'react';
import { Heading, Text } from '~/components/ui/Typography';
import { moderateScale } from 'react-native-size-matters';
import Icon from '~/components/ui/Icon/icon';
import { theme } from '~/themes';

type EmptyStateProps = {
  title: string;
  description?: string;
};

const EmptyState = ({ title, description }: EmptyStateProps) => {
  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        <Icon.Inbox
          width={moderateScale(36)}
          height={moderateScale(36)}
          stroke={theme.colors.primaryDeep}
        />
      </View>
      <Heading level={'3'} style={{ marginBottom: moderateScale(6) }}>
        {title}
      </Heading>
      {description && (
        <Text muted size="sm">
          {description}
        </Text>
      )}
    </View>
  );
};

export default EmptyState;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: theme.spacing[4],
    paddingHorizontal: moderateScale(28),
  },
  iconContainer: {
    width: moderateScale(84),
    height: moderateScale(84),
    backgroundColor: theme.colors.primarySoft,
    borderRadius: theme.radius.pill,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: moderateScale(14),
  },
});
