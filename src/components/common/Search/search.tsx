import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { TextField } from '~/components/ui/TextField';
import Icon from '~/components/ui/Icon/icon';
import { theme } from '~/themes';
import { moderateScale } from 'react-native-size-matters';
import { Button } from '~/components/ui/Button';

type SearchProps = {
  value: string;
  onChange: (...event: any[]) => void;
  onSearch: () => void;
};

const Search = ({ value, onChange, onSearch }: SearchProps) => {
  return (
    <TextField
      value={value}
      onChange={onChange}
      placeholder="ค้นหา Smart Care ID"
      leftSlot={
        <Icon.Search
          width={moderateScale(20)}
          height={moderateScale(20)}
          stroke={theme.colors.inkSoft}
          style={styles.icon}
        />
      }
      rightSlot={
        <Button size="sm" variant="dark" title="ค้นหา" style={styles.button} onPress={onSearch} />
      }
    />
  );
};

export default Search;

const styles = StyleSheet.create({
  icon: {
    marginRight: theme.spacing[3],
  },
  button: {
    marginLeft: 'auto',
  },
});
