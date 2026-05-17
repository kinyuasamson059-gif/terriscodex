import { z } from "zod";

export const roles = [
  "CUSTOMER",
  "SELLER",
  "PROVIDER",
  "INFLUENCER",
  "ADMIN",
  "SUPER_ADMIN"
] as const;

export const productSchema = z.object({
  name: z.string().min(2),
  slug: z.string().min(2),
  description: z.string().min(20),
  price: z.number().positive(),
  compareAtPrice: z.number().positive().optional(),
  categoryId: z.string().uuid(),
  brandId: z.string().uuid().optional(),
  stock: z.number().int().min(0),
  images: z.array(z.string().url()).min(1),
  tags: z.array(z.string()).default([])
});

export const serviceSchema = z.object({
  title: z.string().min(2),
  description: z.string().min(20),
  price: z.number().positive(),
  durationMinutes: z.number().int().min(15),
  locationMode: z.enum(["STUDIO", "HOME", "VIRTUAL", "HYBRID"]),
  serviceAreaKm: z.number().int().min(0).default(0)
});

export const registerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(8),
  role: z.enum(roles).default("CUSTOMER")
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8)
});

export type Role = (typeof roles)[number];
export type ProductInput = z.infer<typeof productSchema>;
export type ServiceInput = z.infer<typeof serviceSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
