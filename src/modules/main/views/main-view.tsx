import { FlatList, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { moderateScale } from 'react-native-size-matters';
import { theme } from '~/themes';
import HeaderBand from '~/components/common/HeaderBand/header-band';
import { Search } from '~/components/common/Search';
import { EmptyState } from '~/components/common/EmptyState';
import RequestCard from '~/components/common/RequestCard/request-card';
import Heading from '~/components/ui/Typography/heading';
import { IconButton } from '~/components/ui/Button';
import Icon from '~/components/ui/Icon/icon';
import useMainViewModel from '../view-models/use-main-view-model';
import { Controller } from 'react-hook-form';

const MainView = () => {
  const insets = useSafeAreaInsets();
  const { control, data, handleLogout, handleAddRequest, handleRequestDetail, handleSearch } =
    useMainViewModel();

  return (
    <>
      <FlatList
        style={styles.container}
        data={data}
        ListHeaderComponent={
          <>
            <HeaderBand onLogout={handleLogout} />
            <Controller
              control={control}
              name="smartCareId"
              render={({ field: { onChange, value } }) => (
                <Search value={value ?? ''} onChange={onChange} onSearch={handleSearch} />
              )}
            />
            <Heading level={'3'} style={{ marginVertical: moderateScale(22) }}>
              คำขอของฉัน
            </Heading>
          </>
        }
        ListEmptyComponent={
          <EmptyState
            title="ยังไม่มีคำขอ"
            description="กดปุ่ม + ด้านล่างเพื่อสร้างคำขอใหม่ได้เลย"
          />
        }
        renderItem={({ item }) => (
          <RequestCard item={item} onPress={() => handleRequestDetail(item)} />
        )}
        keyExtractor={item => `card-${item.id}`}
        removeClippedSubviews={true}
        maxToRenderPerBatch={10}
        maintainVisibleContentPosition={{ minIndexForVisible: 0 }}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: insets.bottom + theme.spacing[4],
          gap: theme.spacing[3],
        }}
      />
      <IconButton
        style={[styles.add, { bottom: insets.bottom + moderateScale(48) }]}
        tone={'accent'}
        onPress={handleAddRequest}>
        <Icon.Plus width={moderateScale(28)} height={moderateScale(28)} stroke={'#FFFFFF'} />
      </IconButton>
    </>
  );
};

export default MainView;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
    backgroundColor: theme.colors.bg,
    padding: theme.spacing[4],
  },
  add: {
    width: moderateScale(64),
    height: moderateScale(64),
    position: 'absolute',
    right: moderateScale(22),
    zIndex: 999,
  },
});
