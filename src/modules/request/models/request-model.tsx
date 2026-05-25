import * as z from 'zod';
import datetime from '~/libs/datetime';

export const requestSchema = z.object({
  id: z.string(),
  title: z.string().min(1, 'กรุณากรอกข้อมูล').max(80),
  description: z.string().min(1, 'กรุณากรอกข้อมูล').max(500),
  createdAt: z.string().optional(),
});

export type TRequest = z.infer<typeof requestSchema>;

export type TRequestDetailParams = { item: TRequest };

export const getDate = () => {
  return datetime().unix().toString();
};
