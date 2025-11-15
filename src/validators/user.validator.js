import { z } from "zod";

export const updateUserSchema = z.object({
  name: z.string().min(2, "Name is required").optional(),
  email: z.email("Invalid email address").optional().refine((val) => val === undefined, {
    message: "Email is not allowed to be updated"
  }),
});
