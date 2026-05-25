import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useSelector } from 'react-redux';
import { RootState } from '~/stores';
import { SplashStack } from '~/navigations/stacks/SplashStack';
import { MainNavigator } from '~/navigations/MainNavigator';
import { AuthStack } from '~/navigations/stacks/AuthStack';

export const RootNavigator = createNativeStackNavigator({
  initialRouteName: 'Splash',
  screens: {
    Splash: SplashStack,
    Auth: {
      // eslint-disable-next-line react-hooks/rules-of-hooks
      if: () => !useSelector((state: RootState) => state.authReducer.authSlice.isLogedIn),
      screen: AuthStack,
    },
    Main: {
      // eslint-disable-next-line react-hooks/rules-of-hooks
      if: () => useSelector((state: RootState) => state.authReducer.authSlice.isLogedIn),
      screen: MainNavigator,
    },
  },
  screenOptions: {
    headerShown: false,
  },
});
