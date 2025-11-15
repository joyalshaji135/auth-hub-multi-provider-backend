import { z } from 'zod';
import { message } from '@constants/zod-response.message';

const createUserSchema = z.object({
  body: z.object({
    name: z.string().min(3, message.NAME_REQUIRED).min(3, message.NAME_MIN_LENGTH),
    email: z.string().email(message.INVALID_EMAIL).min(1, message.EMAIL_REQUIRED),
    password: z
      .string()
      .min(1, message.PASSWORD_REQUIRED)
      .min(6, message.PASSWORD_MIN_LENGTH),
  }),
});

export default createUserSchema;