import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { TRequestDetailParams } from '../models/request-model';

const useRequestDetailViewModel = () => {
  const route = useRoute<RouteProp<{ params: TRequestDetailParams }, 'params'>>();
  const { item } = route.params;
  const navigation = useNavigation();

  const handleGoback = () => {
    navigation.goBack();
  };

  return {
    item,
    handleGoback,
  };
};

export default useRequestDetailViewModel;
