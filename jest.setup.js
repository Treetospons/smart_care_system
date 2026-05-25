// react-native-reanimated
require('react-native-reanimated').setUpTests?.();
jest.mock('react-native-reanimated', () => require('react-native-reanimated/mock'));

// react-native-gesture-handler
require('react-native-gesture-handler/jestSetup');

// react-native-mmkv
jest.mock('react-native-mmkv', () => {
  const { createMockMMKV } = require('react-native-mmkv/lib/createMMKV/createMockMMKV');
  return {
    __esModule: true,
    createMMKV: config => createMockMMKV(config),
  };
});

// react-native-bootsplash
jest.mock('react-native-bootsplash', () => ({
  __esModule: true,
  default: {
    hide: jest.fn().mockResolvedValue(undefined),
    isVisible: jest.fn().mockResolvedValue(false),
    useHideAnimation: jest.fn(),
  },
}));

// react-native-config
jest.mock('react-native-config', () => ({
  __esModule: true,
  default: {
    ENCRYPTION_KEY: 'test-encryption-key',
  },
}));
