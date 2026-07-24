import { z } from "zod";

export const personalInfoSchema = z.object({
  fullName: z.string().min(3, "Full name is required"),

  phone: z.string().regex(/^[6-9]\d{9}$/, "Enter a valid mobile number"),

  //   email: z.string().email("Enter a valid email").optional().or(z.literal("")),

  city: z.string().min(2, "City is required"),

  vehicleType: z.string().min(1, "Select vehicle type"),

  vehicleNumber: z.string().min(5, "Enter vehicle registration number"),
});

export type PersonalInfoFormData = z.infer<typeof personalInfoSchema>;
