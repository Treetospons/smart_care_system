const mockSet = jest.fn();
const mockGetString = jest.fn();
const mockRemove = jest.fn();

jest.mock('~/libs/mmkvStorage', () => ({
  __esModule: true,
  default: {
    set: (...args: unknown[]) => mockSet(...args),
    getString: (...args: unknown[]) => mockGetString(...args),
    remove: (...args: unknown[]) => mockRemove(...args),
  },
}));

import { storage } from './storage';

describe('storage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('setItem writes to mmkv and resolves true', async () => {
    await expect(storage.setItem('token', 'abc')).resolves.toBe(true);
    expect(mockSet).toHaveBeenCalledWith('token', 'abc');
  });

  it('getItem returns the stored value', async () => {
    mockGetString.mockReturnValue('abc');
    await expect(storage.getItem('token')).resolves.toBe('abc');
    expect(mockGetString).toHaveBeenCalledWith('token');
  });

  it('getItem resolves null when the key is missing', async () => {
    mockGetString.mockReturnValue(undefined);
    await expect(storage.getItem('missing')).resolves.toBeNull();
  });

  it('removeItem deletes the key', async () => {
    await expect(storage.removeItem('token')).resolves.toBeUndefined();
    expect(mockRemove).toHaveBeenCalledWith('token');
  });
});
