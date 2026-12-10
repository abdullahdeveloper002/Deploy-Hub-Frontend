import { z } from "zod";

const email = z
  .string({ error: "Email is required" })
  .trim()
  .toLowerCase()
  .max(254, "Email is too long")
  .pipe(z.email("Enter a valid email address"));

const name = z
  .string({ error: "Name is required" })
  .trim()
  .min(1, "Name is required")
  .max(50, "Name must be 50 characters or fewer");

const newPassword = z
  .string({ error: "Password is required" })
  .min(8, "Password must be at least 8 characters")
  .max(128, "Password must be 128 characters or fewer");

// A password you already have, typed again. Empty for accounts that have none.
const currentPassword = z.string().max(128).optional();

export const signupSchema = z.object({ name, email, password: newPassword });

export const updateProfileSchema = z.object({ name, email, currentPassword });

export const changePasswordSchema = z.object({ currentPassword, newPassword });

export const deleteAccountSchema = z.object({
  confirmEmail: z.string({ error: "Type your email to confirm" }).trim().toLowerCase(),
  currentPassword,
});

export const loginSchema = z.object({
  email,
  password: z.string({ error: "Password is required" }).min(1, "Password is required").max(128),
});
