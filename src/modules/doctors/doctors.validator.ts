import { z } from "zod";

export const createDoctorSchema = z.object({
  fullName: z.string().trim().min(2).max(160),
  email: z.email()
});

export const updateDoctorSchema = createDoctorSchema.partial();
