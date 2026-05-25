import { timeAgo } from './dateFormat';

describe('timeAgo', () => {
  const now = new Date('2026-05-25T12:00:00Z');

  beforeAll(() => {
    jest.useFakeTimers();
    jest.setSystemTime(now);
  });

  afterAll(() => {
    jest.useRealTimers();
  });

  it('treats an all-digit string as a unix timestamp', () => {
    const tenMinutesAgo = Math.floor(now.getTime() / 1000) - 600;
    expect(timeAgo(String(tenMinutesAgo))).toContain('ที่แล้ว');
  });

  it('parses a normal date string', () => {
    const result = timeAgo('2026-05-25T11:00:00Z');
    expect(result).toContain('ที่แล้ว');
  });

  it('reports a future date with "อีก"', () => {
    const result = timeAgo('2026-05-25T13:00:00Z');
    expect(result).toContain('อีก');
  });
});
