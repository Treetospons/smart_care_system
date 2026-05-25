import { StyleSheet, View } from 'react-native';
import React from 'react';
import { theme } from '~/themes';
import { Heading, Text } from '~/components/ui/Typography';
import { Button } from '~/components/ui/Button';
import { TextField } from '~/components/ui/TextField';
import { moderateScale } from 'react-native-size-matters';
import useLoginViewModel from '../view-models/use-login-view-model';
import { Icon } from '~/components/ui/Icon';
import { Controller } from 'react-hook-form';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const LoginView = () => {
  const insets = useSafeAreaInsets();
  const { control, isValid, handleLogin } = useLoginViewModel();

  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <View style={styles.iconContainer}>
          <Icon.HeartHandshake
            width={moderateScale(50)}
            height={moderateScale(50)}
            stroke={'#FFFFFF'}
          />
        </View>
        <Heading level="1" style={styles.heading}>
          ยินดีต้อนรับ
        </Heading>
        <Text muted size="md">
          เข้าสู่ระบบ{' '}
          <Text muted size="md" style={styles.smartCareText}>
            Smart Care
          </Text>
        </Text>
        <Text muted size="md">
          แจ้งปัญหาและขอความช่วยเหลือภายในสำนักงาน
        </Text>
      </View>
      <View style={styles.textFieldContainer}>
        <Controller
          control={control}
          name="identity"
          render={({ field: { onChange, value }, fieldState: { error } }) => (
            <TextField
              value={value}
              onChange={onChange}
              placeholder="เลขบัตรประชาชน หรือ เบอร์โทรศัพท์"
              helperText="กรอกเลขบัตรประชาชน 13 หลัก หรือเบอร์โทร 10 หลัก"
              keyboardType="number-pad"
              error={error?.message}
              maxLength={13}
              leftSlot={
                value?.startsWith('0') && value?.length !== 13 ? (
                  <Icon.Phone
                    width={moderateScale(20)}
                    height={moderateScale(20)}
                    stroke={theme.colors.inkSoft}
                    style={styles.icon}
                  />
                ) : (
                  <Icon.IdCard
                    width={moderateScale(20)}
                    height={moderateScale(20)}
                    stroke={theme.colors.inkSoft}
                    style={styles.icon}
                  />
                )
              }
            />
          )}
        />
      </View>
      <View style={styles.spacer} />
      <Button
        variant="primary"
        size="lg"
        title="เข้าสู่ระบบ"
        onPress={handleLogin}
        disabled={!isValid}
        style={{ marginBottom: insets.bottom + moderateScale(48) }}
      />
    </View>
  );
};

export default LoginView;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
    backgroundColor: theme.colors.bg,
    padding: theme.spacing[4],
  },
  iconContainer: {
    width: moderateScale(108),
    height: moderateScale(108),
    backgroundColor: theme.colors.primaryDeep,
    borderRadius: theme.radius.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: {
    marginRight: theme.spacing[3],
  },
  headerContainer: {
    alignItems: 'center',
    marginTop: moderateScale(22),
    marginBottom: moderateScale(22),
  },
  heading: {
    marginTop: moderateScale(18),
    marginBottom: moderateScale(6),
  },
  smartCareText: {
    color: theme.colors.primaryDeep,
    fontFamily: theme.fonts.ibmPlexSansThaiLooped.bold,
  },
  textFieldContainer: {
    marginTop: moderateScale(6),
  },
  spacer: {
    flex: 1,
  },
});
