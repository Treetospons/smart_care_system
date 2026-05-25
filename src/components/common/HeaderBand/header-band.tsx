import { StyleSheet, View } from 'react-native';
import React from 'react';
import { moderateScale } from 'react-native-size-matters';
import { Icon } from '~/components/ui/Icon';
import { theme } from '~/themes';
import { Text } from '~/components/ui/Typography';
import { IconButton } from '~/components/ui/Button';

type HeaderBandProps = {
  onLogout?: () => void;
};

const HeaderBand = ({ onLogout }: HeaderBandProps) => {
  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        <Icon.HeartHandshake
          width={moderateScale(22)}
          height={moderateScale(22)}
          stroke={'#FFFFFF'}
        />
      </View>
      <View style={styles.textContainer}>
        <Text muted style={styles.greetingText}>
          สวัสดี
        </Text>
        <Text style={styles.titleText}>Smart Care</Text>
      </View>
      <IconButton style={styles.logoutButton} onPress={onLogout}>
        <Icon.LogOut
          width={moderateScale(20)}
          height={moderateScale(20)}
          stroke={theme.colors.inkSoft}
        />
      </IconButton>
    </View>
  );
};

export default HeaderBand;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing[1],
    paddingVertical: moderateScale(22),
    backgroundColor: 'transparent',
  },
  iconContainer: {
    width: moderateScale(42),
    height: moderateScale(42),
    backgroundColor: theme.colors.primary,
    borderRadius: theme.radius.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textContainer: {
    flexDirection: 'column',
    marginLeft: theme.spacing[3],
  },
  greetingText: {
    fontSize: theme.sizes.sm,
    fontFamily: theme.fonts.ibmPlexSansThaiLooped.semiBold,
  },
  titleText: {
    fontSize: theme.sizes.lg,
    fontFamily: theme.fonts.plusJakartaSans.bold,
    color: theme.colors.ink,
  },
  logoutButton: {
    marginLeft: 'auto',
  },
});
