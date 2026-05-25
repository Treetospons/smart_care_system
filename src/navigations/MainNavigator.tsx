import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MainStack } from '~/navigations/stacks/MainStack';

export const MainNavigator = createBottomTabNavigator({
  initialRouteName: 'MainStack',
  screens: {
    MainStack: MainStack,
  },
  screenOptions: {
    headerShown: false,
    tabBarStyle: {
      display: 'none',
    },
  },
});
