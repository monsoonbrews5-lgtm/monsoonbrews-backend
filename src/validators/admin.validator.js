import { z } from "zod";

export const adminRegisterSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters long"),
  role: z.enum(["super_admin", "manager", "staff"]).optional().default("staff")
});

export const adminLoginSchema = z.object({
  email: z.email("Invalid email"),
  password: z.string().min(6, "Password required")
});

