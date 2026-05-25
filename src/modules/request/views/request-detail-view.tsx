import { StyleSheet, View } from 'react-native';
import React from 'react';
import { moderateScale } from 'react-native-size-matters';
import { theme } from '~/themes';
import { Card } from '~/components/ui/Card';
import { Heading, Label, Text } from '~/components/ui/Typography';
import { Icon } from '~/components/ui/Icon';
import AppBar from '~/components/common/AppBar/app-bar';
import useRequestDetailViewModel from '../view-models/use-request-detail-view-model';
import { TRequestDetailParams } from '../models/request-model';
import { StaticScreenProps } from '@react-navigation/native';
import TimeAgo from '~/components/common/TimeAgo/time-ago';

type RequestDetailProps = StaticScreenProps<TRequestDetailParams>;

const RequestDetailView = (_: RequestDetailProps) => {
  const { item, handleGoback } = useRequestDetailViewModel();

  return (
    <View style={styles.container}>
      <AppBar title="รายละเอียดคำขอ" onBack={handleGoback} />
      <View style={styles.content}>
        <Card style={styles.card}>
          <View style={styles.headerContainer}>
            <View style={styles.brand}>
              <Icon.HeartHandshake
                width={moderateScale(26)}
                height={moderateScale(26)}
                stroke={theme.colors.primaryDeep}
              />
            </View>
            <View style={styles.titleContainer}>
              <Label>SMART CARE ID</Label>
              <Text
                style={{ fontFamily: theme.fonts.plusJakartaSans.bold, fontSize: theme.sizes.md }}>
                {item.id}
              </Text>
            </View>
          </View>
          <Heading level="2">{item.title}</Heading>
        </Card>
        <Card>
          <Label style={styles.detail}>รายละเอียด</Label>
          <Text muted size="sm">
            {item.description}
          </Text>
          {item?.createdAt && <TimeAgo time={item?.createdAt} />}
        </Card>
      </View>
    </View>
  );
};

export default RequestDetailView;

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
    paddingVertical: moderateScale(22),
    gap: theme.spacing[4],
  },
  card: {
    padding: moderateScale(22),
    gap: moderateScale(14),
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(14),
  },
  brand: {
    width: moderateScale(56),
    height: moderateScale(56),
    backgroundColor: theme.colors.primarySoft,
    borderRadius: theme.radius.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  titleContainer: {
    flexDirection: 'column',
  },
  detail: {
    marginBottom: theme.spacing[2],
  },
});
