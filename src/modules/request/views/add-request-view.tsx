import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { moderateScale } from 'react-native-size-matters';
import { theme } from '~/themes';
import { TextField } from '~/components/ui/TextField';
import { Button } from '~/components/ui/Button';
import { TextArea } from '~/components/ui/TextArea';
import AppBar from '~/components/common/AppBar/app-bar';
import Icon from '~/components/ui/Icon/icon';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import useAddRequestViewModel from '../view-models/use-add-request-view-model';
import { Controller } from 'react-hook-form';

const AddRequestView = () => {
  const insets = useSafeAreaInsets();
  const { control, isValid, handleSend, handleGoback } = useAddRequestViewModel();

  return (
    <View style={[styles.container, { paddingBottom: insets.bottom + moderateScale(48) }]}>
      <AppBar title="สร้างคำขอใหม่" onBack={handleGoback} />
      <View style={styles.content}>
        <Controller
          control={control}
          name="title"
          render={({ field: { onChange, value }, fieldState: { error } }) => (
            <TextField
              value={value}
              onChange={onChange}
              placeholder="สรุปสั้นๆ ว่าเกิดอะไรขึ้น"
              label="หัวข้อปัญหา"
              maxLength={80}
              helperText={`${value?.length ?? 0}/80`}
              error={error?.message}
              leftSlot={
                <Icon.PencilLine
                  width={moderateScale(20)}
                  height={moderateScale(20)}
                  stroke={theme.colors.inkSoft}
                  style={styles.icon}
                />
              }
            />
          )}
        />
        <Controller
          control={control}
          name="description"
          render={({ field: { onChange, value }, fieldState: { error } }) => (
            <TextArea
              label="รายละเอียด"
              value={value}
              onChange={onChange}
              placeholder="เล่ารายละเอียดเพิ่มเติม เช่น สถานที่ อุปกรณ์ และอาการที่พบ"
              rows={5}
              maxLength={500}
              error={error?.message}
              helperText={`${value?.length ?? 0}/500 — ยิ่งละเอียด ยิ่งช่วยเราดูแลได้ไว`}
            />
          )}
        />
      </View>
      <View style={styles.spacer} />
      <Button
        variant="primary"
        size="lg"
        title="ส่งคำขอ"
        disabled={!isValid}
        onPress={handleSend}
        leftIcon={
          <Icon.Send
            width={moderateScale(20)}
            height={moderateScale(20)}
            stroke={'#FFFFFF'}
            style={styles.icon}
          />
        }
      />
    </View>
  );
};

export default AddRequestView;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
    backgroundColor: theme.colors.bg,
    padding: theme.spacing[4],
  },
  content: {
    flex: 1,
    flexDirection: 'column',
    paddingVertical: theme.spacing[1],
    gap: moderateScale(18),
  },
  icon: {
    marginRight: theme.spacing[3],
  },
  spacer: {
    flex: 1,
  },
});
