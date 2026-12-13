import 'dotenv/config';
import { z } from 'zod';

const schema = z.object({
  BASE_URL: z.string().url(),
  LOGIN_PATH: z.string().min(1),
  ADMIN_USERNAME: z.string().min(1),
  ADMIN_PASSWORD: z.string().min(1),
  WRONG_PASSWORD: z.string().min(1),
});

export const env = schema.parse(process.env);

export function urlFor(path: string = env.LOGIN_PATH): string {
  return new URL(path, env.BASE_URL).toString();
}