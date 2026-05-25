import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginView from '~/modules/auth/views/login-view';

export const AuthStack = createNativeStackNavigator({
  initialRouteName: 'LoginScreen',
  screens: {
    LoginScreen: LoginView,
  },
  screenOptions: {
    headerShown: false,
  },
});
