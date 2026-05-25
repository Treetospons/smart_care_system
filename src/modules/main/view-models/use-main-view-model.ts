import { useNavigation } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '~/stores/reducers/auth/auth-slice';
import { clear } from '~/stores/reducers/reqiest/reqiest-slice';
import { RootState } from '~/stores';
import { TRequest } from '~/modules/request/models/request-model';
import { toast } from 'sonner-native';
import { useForm } from 'react-hook-form';
import { searchSchema, TSearch } from '../models/main-model';
import { zodResolver } from '@hookform/resolvers/zod';
import { theme } from '~/themes';
import { moderateScale } from 'react-native-size-matters';

const useMainViewModel = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const { data } = useSelector((state: RootState) => state.reqiestReducer.reqiestSlice);

  const { control, handleSubmit } = useForm<TSearch>({
    resolver: zodResolver(searchSchema),
  });

  const handleLogout = () => {
    dispatch(clear());
    dispatch(logout());
  };

  const handleAddRequest = () => {
    navigation.navigate('Main', {
      screen: 'MainStack',
      params: {
        screen: 'AddRequestScreen',
      },
    });
  };

  const handleRequestDetail = (item: TRequest) => {
    navigation.navigate('Main', {
      screen: 'MainStack',
      params: {
        screen: 'RequestDetailScreen',
        params: {
          item,
        },
      },
    });
  };

  const handleSearch = handleSubmit((_data: TSearch) => {
    const item = data.find(req => req.id === _data.smartCareId);

    if (item) handleRequestDetail(item);
    if (!item)
      toast.error('ไม่พบคำขอ!', {
        styles: {
          title: {
            fontFamily: theme.fonts.ibmPlexSansThaiLooped.medium,
            fontSize: moderateScale(14),
            color: theme.colors.danger,
          },
        },
        duration: 1000,
      });
  });

  const sortASC = (data: TRequest[]) => {
    return [...data].sort((a, b) => b.id.localeCompare(a.id));
  };

  return {
    control,
    data: sortASC(data),
    handleLogout,
    handleAddRequest,
    handleRequestDetail,
    handleSearch,
  };
};

export default useMainViewModel;
