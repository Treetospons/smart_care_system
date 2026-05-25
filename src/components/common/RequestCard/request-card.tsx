import { StyleSheet } from 'react-native';
import React from 'react';
import Card from '~/components/ui/Card/card';
import { Label, Text } from '~/components/ui/Typography';
import { theme } from '~/themes';
import { TimeAgo } from '../TimeAgo';

type TRequestCard = {
  id?: string;
  title?: string;
  createdAt?: string;
};

type RequestCardProps = {
  item: TRequestCard;
  onPress?: () => void;
};

const RequestCard = ({ item, onPress }: RequestCardProps) => {
  return (
    <Card onPress={onPress}>
      <Label style={styles.idContainer} numberOfLines={1} ellipsizeMode="tail">
        {item?.id ?? '-'}
      </Label>
      <Text style={styles.titleContainer} numberOfLines={1} ellipsizeMode="tail">
        {item?.title ?? '-'}
      </Text>
      {item?.createdAt && <TimeAgo time={item?.createdAt} />}
    </Card>
  );
};

export default RequestCard;

const styles = StyleSheet.create({
  idContainer: {
    fontSize: theme.sizes.sm,
    fontFamily: theme.fonts.plusJakartaSans.bold,
    color: theme.colors.inkSoft,
    marginBottom: theme.spacing[2],
  },
  titleContainer: {
    fontFamily: theme.fonts.ibmPlexSansThaiLooped.bold,
    fontSize: theme.sizes.md,
    color: theme.colors.ink,
  },
});
