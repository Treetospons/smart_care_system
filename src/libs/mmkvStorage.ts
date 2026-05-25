import { createMMKV } from 'react-native-mmkv';
import { ENV } from '~/config';

const mmkvStorage = createMMKV({
  id: 'storage',
  encryptionKey: ENV.ENCRYPTION_KEY,
  encryptionType: 'AES-256',
});

export default mmkvStorage;
