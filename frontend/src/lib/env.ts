import { z } from "zod";

import { DEFAULT_API_BASE_URL } from "@/constants/api";

const envSchema = z.object({
  NEXT_PUBLIC_API_BASE_URL: z.string().url().default(DEFAULT_API_BASE_URL),
});

export const env = envSchema.parse({
  NEXT_PUBLIC_API_BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL,
});
