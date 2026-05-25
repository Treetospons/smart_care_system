import { View } from 'react-native';
import { useSplashViewModel } from '../view-models/use-splash-view-model';

const SplashView = () => {
  useSplashViewModel();

  return <View />;
};

export default SplashView;
