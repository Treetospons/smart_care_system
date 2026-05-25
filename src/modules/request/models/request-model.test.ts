import { getDate, requestSchema } from './request-model';

describe('getDate', () => {
  it('returns the current unix time as a string', () => {
    jest.useFakeTimers();
    jest.setSystemTime(new Date('2026-05-25T12:00:00Z'));

    const expected = Math.floor(Date.now() / 1000).toString();
    expect(getDate()).toBe(expected);

    jest.useRealTimers();
  });
});

describe('requestSchema', () => {
  it('passes with valid data', () => {
    const result = requestSchema.safeParse({
      id: '1',
      title: 'หัวข้อ',
      description: 'รายละเอียด',
    });
    expect(result.success).toBe(true);
  });

  it('fails when title is empty', () => {
    const result = requestSchema.safeParse({ id: '1', title: '', description: 'x' });
    expect(result.success).toBe(false);
    expect(result.error?.issues[0].message).toBe('กรุณากรอกข้อมูล');
  });

  it('fails when description exceeds 500 chars', () => {
    const result = requestSchema.safeParse({
      id: '1',
      title: 'x',
      description: 'a'.repeat(501),
    });
    expect(result.success).toBe(false);
  });

  it('allows an optional createdAt', () => {
    const result = requestSchema.safeParse({
      id: '1',
      title: 'x',
      description: 'y',
      createdAt: '1700000000',
    });
    expect(result.success).toBe(true);
  });
});
