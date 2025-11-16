import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z
    .enum(["development", "production", "test"])
    .default("development"),
  PORT: z.string().default("3000"),
  R2_ENDPOINT: z.string().default("http://localhost:4566"),
  R2_ACCESS_KEY_ID: z.string().default("test"),
  R2_SECRET_ACCESS_KEY: z.string().default("test"),
  R2_BUCKET_NAME: z.string().default("local-bucket"),
});

export const env = envSchema.parse(process.env);
