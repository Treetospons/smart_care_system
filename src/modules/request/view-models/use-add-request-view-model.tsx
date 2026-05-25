import { useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { getDate, requestSchema, TRequest } from '../models/request-model';
import { useDispatch } from 'react-redux';
import { add } from '~/stores/reducers/reqiest/reqiest-slice';
import { toast } from 'sonner-native';
import { theme } from '~/themes';
import { moderateScale } from 'react-native-size-matters';

const useAddRequestViewModel = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const {
    control,
    handleSubmit,
    reset,
    formState: { isValid },
  } = useForm<TRequest>({
    resolver: zodResolver(requestSchema),
    defaultValues: {
      id: getDate(),
    },
  });

  useFocusEffect(
    useCallback(() => {
      reset({ id: getDate() });
    }, [reset]),
  );

  const handleSend = handleSubmit((_data: TRequest) => {
    const payload: TRequest = {
      ..._data,
      createdAt: getDate(),
    };
    dispatch(add(payload));
    reset({ id: getDate(), title: '', description: '' });
    toast.success('สร้างคำขอสำเร็จ!', {
      styles: {
        title: {
          fontFamily: theme.fonts.ibmPlexSansThaiLooped.medium,
          fontSize: moderateScale(14),
          color: theme.colors.success,
        },
      },
      duration: 1000,
    });
  });

  const handleGoback = () => {
    navigation.goBack();
  };

  return {
    control,
    isValid,
    handleSend,
    handleGoback,
  };
};

export default useAddRequestViewModel;
