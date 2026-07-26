import { z } from "zod";

export const ProfileSchema = z.object({
  fullName: z.string().min(2),

  gender: z.string().min(1),

  dob: z.string().min(1),

  about: z.string().max(150, "Maximum 150 characters"),
});
