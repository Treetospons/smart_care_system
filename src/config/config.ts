import Config from 'react-native-config';

const ENV = {
  ENCRYPTION_KEY: Config.ENCRYPTION_KEY!,
} as const;

export default ENV;
