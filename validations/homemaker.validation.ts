import { z } from "zod";

export const businessInfoSchema = z.object({
  kitchenName: z.string().min(3, "Kitchen name must be at least 3 characters"),

  ownerName: z.string().min(3, "Owner name is required"),

  house: z.string().min(2, "House / Flat is required"),

  area: z.string().min(2, "Area is required"),

  city: z.string().min(2, "City is required"),

  state: z.string().min(2, "State is required"),

  pincode: z.string().regex(/^[0-9]{6}$/, "Enter valid pincode"),

  fssaiNumber: z.string().optional(),
});

export type BusinessInfoFormData = z.infer<typeof businessInfoSchema>;

export const bankDetailsSchema = z
  .object({
    accountHolder: z.string().min(3, "Account holder name is required"),

    bankName: z.string().min(2, "Bank name is required"),

    accountNumber: z
      .string()
      .min(6, "Account number must be at least 6 digits")
      .max(18, "Account number too long"),

    confirmAccountNumber: z.string().min(1, "Please confirm account number"),

    ifscCode: z
      .string()
      .min(4, "Enter a valid IFSC code")
      .regex(/^[A-Z]{4}[0][A-Z0-9]{6}$/, "IFSC format: 4 letters + 0 + 6 chars (e.g. HDFC0001234)"),
  })
  .refine((data) => data.accountNumber === data.confirmAccountNumber, {
    message: "Account numbers do not match",
    path: ["confirmAccountNumber"],
  });

export type BankDetailsFormData = z.infer<typeof bankDetailsSchema>;
