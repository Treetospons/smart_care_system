import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SplashView from '~/modules/splash/views/splash-view';

export const SplashStack = createNativeStackNavigator({
  initialRouteName: 'SplashScreen',
  screens: {
    SplashScreen: SplashView,
  },
  screenOptions: {
    headerShown: false,
  },
});
