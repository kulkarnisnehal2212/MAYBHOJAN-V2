import { z } from "zod";
import { REGEX } from "@/utils/regex";
import { ValidationMessages } from "@/constants/validationMessages";

export const CommonValidation = {
  name: z
    .string()
    .trim()
    .min(2, ValidationMessages.REQUIRED)
    .max(50, "Maximum 50 characters allowed.")
    .regex(REGEX.name, ValidationMessages.INVALID_NAME),

  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .regex(REGEX.email, ValidationMessages.INVALID_EMAIL),

  phone: z.string().trim().regex(REGEX.phone, ValidationMessages.INVALID_PHONE),

  password: z
    .string()
    .regex(REGEX.password, ValidationMessages.INVALID_PASSWORD),

  otp: z.string().regex(REGEX.otp, ValidationMessages.INVALID_OTP),

  dob: z.string().min(1, "Date of birth is required."),

  gender: z.enum(["Male", "Female", "Other"], {
    message: "Please select your gender.",
  }),

  about: z
    .string()
    .trim()
    .max(200, "Maximum 200 characters allowed.")
    .optional(),

  profileImage: z.string().optional(),
};
