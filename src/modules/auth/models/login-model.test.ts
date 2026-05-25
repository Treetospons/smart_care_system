import { isValidThaiID, isValidThaiMobile, loginSchema } from './login-model';

describe('isValidThaiID', () => {
  const validId = '1101700230708';

  it('returns true for a valid Thai national ID', () => {
    expect(isValidThaiID(validId)).toBe(true);
  });

  it('accepts IDs with non-digit separators', () => {
    expect(isValidThaiID('1-1017-00230-70-8')).toBe(true);
  });

  it('returns false when length is not 13', () => {
    expect(isValidThaiID('110170023070')).toBe(false);
    expect(isValidThaiID('11017002307055')).toBe(false);
  });

  it('returns false for all-identical digits', () => {
    expect(isValidThaiID('1111111111111')).toBe(false);
  });

  it('returns false when the check digit is wrong', () => {
    expect(isValidThaiID('1101700230704')).toBe(false);
  });
});

describe('isValidThaiMobile', () => {
  it.each(['0612345678', '0812345678', '0912345678'])('returns true for valid mobile %s', phone => {
    expect(isValidThaiMobile(phone)).toBe(true);
  });

  it('accepts numbers with separators', () => {
    expect(isValidThaiMobile('081-234-5678')).toBe(true);
  });

  it('returns false for wrong prefix', () => {
    expect(isValidThaiMobile('0712345678')).toBe(false);
    expect(isValidThaiMobile('1812345678')).toBe(false);
  });

  it('returns false for wrong length', () => {
    expect(isValidThaiMobile('081234567')).toBe(false);
    expect(isValidThaiMobile('08123456789')).toBe(false);
  });
});

describe('loginSchema', () => {
  it('passes with a valid national ID', () => {
    expect(loginSchema.safeParse({ identity: '1101700230708' }).success).toBe(true);
  });

  it('passes with a valid mobile number', () => {
    expect(loginSchema.safeParse({ identity: '0812345678' }).success).toBe(true);
  });

  it('fails on empty input', () => {
    const result = loginSchema.safeParse({ identity: '' });
    expect(result.success).toBe(false);
    expect(result.error?.issues[0].message).toBe('กรุณากรอกข้อมูล');
  });

  it('reports a phone error message when input starts with 0', () => {
    const result = loginSchema.safeParse({ identity: '0712345678' });
    expect(result.success).toBe(false);
    expect(result.error?.issues[0].message).toContain('เบอร์โทรไม่ถูกต้อง');
  });

  it('reports an ID error message when input does not start with 0', () => {
    const result = loginSchema.safeParse({ identity: '1234567890124' });
    expect(result.success).toBe(false);
    expect(result.error?.issues[0].message).toContain('เลขบัตรประชาชนไม่ถูกต้อง');
  });
});
