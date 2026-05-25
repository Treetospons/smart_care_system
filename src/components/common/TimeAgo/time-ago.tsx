import { StyleSheet, View } from 'react-native';
import React from 'react';
import Icon from '~/components/ui/Icon/icon';
import Text from '~/components/ui/Typography/text';
import { timeAgo } from '~/utils/dateFormat';
import { moderateScale } from 'react-native-size-matters';
import { theme } from '~/themes';

type TimeAgoProps = {
  time: string;
};

const TimeAgo = ({ time }: TimeAgoProps) => {
  return (
    <View style={styles.container}>
      <Icon.Clock3
        width={moderateScale(14)}
        height={moderateScale(14)}
        stroke={theme.colors.muted}
      />
      <Text muted size="sm" numberOfLines={1} ellipsizeMode="tail">
        {timeAgo(time)}
      </Text>
    </View>
  );
};

export default TimeAgo;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: moderateScale(10),
    gap: moderateScale(6),
  },
});
