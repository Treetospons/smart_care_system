import { useEffect } from 'react';
import BootSplash from 'react-native-bootsplash';
import { useNavigation } from '@react-navigation/native';
import type { RootState } from '~/stores';
import { useSelector } from 'react-redux';

export const useSplashViewModel = () => {
  const navigation = useNavigation();
  const { isLogedIn } = useSelector((state: RootState) => state.authReducer.authSlice);

  useEffect(() => {
    const init = async () => {};

    init().finally(async () => {
      BootSplash.hide({ fade: true });

      navigation.reset({
        index: 0,
        routes: [{ name: isLogedIn ? 'Main' : 'Auth' }],
      });
    });
  }, [navigation, isLogedIn]);
};
