import * as z from 'zod';

export const loginSchema = z.object({
  identity: z
    .string()
    .min(1, 'กรุณากรอกข้อมูล')
    .superRefine((val, ctx) => {
      if (isValidThaiID(val) || isValidThaiMobile(val)) return;

      const msg = val.startsWith('0')
        ? 'เบอร์โทรไม่ถูกต้อง (ต้องขึ้นต้นด้วย 0 ตามด้วย 6, 8, 9)'
        : 'เลขบัตรประชาชนไม่ถูกต้อง กรุณาตรวจสอบอีกครั้ง';

      ctx.addIssue({ code: 'custom', message: msg, isPhone: val.startsWith('0') });
    }),
});

export type TLogin = z.infer<typeof loginSchema>;

export const isValidThaiID = (id: string): boolean => {
  const digits = id.replace(/\D/g, '');

  if (digits.length !== 13) return false;

  if (/^(\d)\1{12}$/.test(digits)) return false;

  const sum = digits
    .slice(0, 12)
    .split('')
    .reduce((acc, ch, i) => acc + parseInt(ch, 10) * (13 - i), 0);

  const checkDigit = (11 - (sum % 11)) % 10;
  return checkDigit === parseInt(digits.charAt(12), 10);
};

export const isValidThaiMobile = (phone: string): boolean => {
  const digits = phone.replace(/\D/g, '');

  return /^0[689]\d{8}$/.test(digits);
};
