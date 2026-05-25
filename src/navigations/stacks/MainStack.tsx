import { createNativeStackNavigator } from '@react-navigation/native-stack';
import MainView from '~/modules/main/views/main-view';
import AddRequestView from '~/modules/request/views/add-request-view';
import RequestDetailView from '~/modules/request/views/request-detail-view';

export const MainStack = createNativeStackNavigator({
  initialRouteName: 'MainScreen',
  screens: {
    MainScreen: MainView,
    AddRequestScreen: AddRequestView,
    RequestDetailScreen: RequestDetailView,
  },
  screenOptions: {
    headerShown: false,
  },
});
