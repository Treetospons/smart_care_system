import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { loginSchema, TLogin } from '../models/login-model';
import { useDispatch } from 'react-redux';
import { login } from '~/stores/reducers/auth/auth-slice';

const useLoginViewModel = () => {
  const dispatch = useDispatch();
  const {
    control,
    handleSubmit,
    formState: { isValid },
  } = useForm<TLogin>({
    resolver: zodResolver(loginSchema),
  });

  const handleLogin = handleSubmit((_data: TLogin) => {
    dispatch(login({ userToken: _data.identity }));
  });

  return {
    control,
    isValid,
    handleLogin,
  };
};

export default useLoginViewModel;
