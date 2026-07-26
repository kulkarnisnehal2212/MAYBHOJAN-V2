import { z } from "zod";
import { CommonValidation } from "./common.validation";

export const LoginSchema = z.object({
  email: CommonValidation.email,
  password: CommonValidation.password,
});

export type LoginFormData = z.infer<typeof LoginSchema>;

export const RegisterSchema = z.object({
  fullName: CommonValidation.name,
  email: CommonValidation.email,
  phone: CommonValidation.phone,
  password: CommonValidation.password,
  accepted: z.boolean(),
});

export type RegisterFormData = z.infer<typeof RegisterSchema>;

export const ResetPasswordSchema = z
  .object({
    password: CommonValidation.password,
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match",
  });

export type ResetPasswordFormData = z.infer<typeof ResetPasswordSchema>;

export const ForgotPasswordSchema = z.object({
  email: CommonValidation.email,
});

export type ForgotPasswordFormData = z.infer<typeof ForgotPasswordSchema>;
