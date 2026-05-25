import { type StaticParamList } from '@react-navigation/native';
import { type RootNavigator } from '~/navigations/RootNavigator';

type RootStackParamList = StaticParamList<typeof RootNavigator>;

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
