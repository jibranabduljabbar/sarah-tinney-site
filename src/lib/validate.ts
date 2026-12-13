import { z } from "zod";

export const cartSchema = z.object({
  currency: z.enum(["AUD", "USD"]),
  lines: z.array(z.object({ id: z.number().int(), qty: z.number().int().min(1).max(20) })).min(1).max(30),
});

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please tell me your name").max(120),
  email: z.string().trim().email("That email doesn't look quite right").max(200),
  message: z.string().trim().min(5, "A few more words, please").max(5000),
  website: z.string().max(0).optional(), // honeypot
});

export const newsletterSchema = z.object({
  email: z.string().trim().email("That email doesn't look quite right").max(200),
  name: z.string().trim().max(120).optional(),
  list: z.enum(["general", "kids", "grownups"]).default("general"),
});
