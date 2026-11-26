import { z } from "zod";

export const studentLoginSchema = z.object({
  email: z.string().email("enter valid email"),
  password: z.string().min(1, "password is required"),
});

export const staffLoginSchema = z.object({
  email: z.string().email("enter valid email"),
  password: z.string().min(1, "password is required"),
});

export const studentRegisterSchema = z
  .object({
    fullName: z.string().min(3, "name must be minimum 3 letters"),
    email: z.string().email("enter valid email"),
    rollNo: z.string().min(1, "roll number is required"),
    department: z.string().min(2, "department is required"),
    year: z.string().min(1, "year is required"),
    semester: z.string().min(1, "semester is required"),
    password: z.string().min(6, "password must be minimum 6 letters"),
    confirmPassword: z.string().min(6, "confirm your password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords must match",
    path: ["confirmPassword"],
  });

export const staffRegisterSchema = z
  .object({
    fullName: z.string().min(3, "name must be minimum 3 letters"),
    email: z.string().email("enter valid email"),
    staffId: z.string().min(1, "staff id is required"),
    department: z.string().min(2, "department is required"),
    staffSignupCode: z.string().min(1, "staff signup code is required"),
    password: z.string().min(6, "password must be minimum 6 letters"),
    confirmPassword: z.string().min(6, "confirm your password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords must match",
    path: ["confirmPassword"],
  });