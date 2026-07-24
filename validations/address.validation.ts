import { z } from "zod";
import { REGEX } from "@/utils/regex";
import { ValidationMessages } from "@/constants/validationMessages";

export const AddressSchema = z.object({
  addressLine1: z.string().trim().min(5, "Address is required."),

  addressLine2: z.string().trim().optional(),

  landmark: z.string().trim().optional(),

  city: z.string().trim().min(2, "City is required."),

  district: z.string().trim().min(2, "District is required."),

  state: z.string().trim().min(2, "State is required."),

  country: z.string().trim().default("India"),

  pincode: z.string().regex(REGEX.pincode, ValidationMessages.INVALID_PINCODE),
});
