// validations/delivery.validation.ts

import { z } from "zod";
import { CommonValidation } from "./common.validation";

export const personalInfoSchema = z.object({
  fullName: CommonValidation.name,
  phone: CommonValidation.phone,
  vehicleType: z.string().min(1, "Please select a vehicle type."),
  vehicleNumber: z
    .string()
    .trim()
    .min(4, "Please enter a valid vehicle number.")
    .max(20, "Vehicle number too long."),
  deliveryArea: z
    .string()
    .trim()
    .min(2, "Please enter your delivery area.")
    .max(100),
});

export type PersonalInfoFormData = z.infer<typeof personalInfoSchema>;
