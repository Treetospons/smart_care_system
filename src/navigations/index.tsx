import { createStaticNavigation } from '@react-navigation/native';
import { RootNavigator } from '~/navigations/RootNavigator';

export const Navigation = createStaticNavigation(RootNavigator);
