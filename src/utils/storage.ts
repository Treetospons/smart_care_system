import { Storage } from 'redux-persist';
import mmkvStorage from '~/libs/mmkvStorage';

export const storage: Storage = {
  setItem: (key: string, value: string) => {
    mmkvStorage.set(key, value);
    return Promise.resolve(true);
  },
  getItem: (key: string) => {
    const value = mmkvStorage.getString(key);
    return Promise.resolve(value ?? null);
  },
  removeItem: (key: string) => {
    mmkvStorage.remove(key);
    return Promise.resolve();
  },
};
