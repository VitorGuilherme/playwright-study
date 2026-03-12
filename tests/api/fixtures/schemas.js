import { z } from "zod";

export const registerSuccessSchema = z.object({
  _id: z.string(),
  token: z.string(),
});

export const invalidEmailSchema = z.object({
  errors: z.array(z.string().min(1)),
});

export const invalidPasswordSchema = z.object({
  errors: z.array(z.string().min(1)),
});
