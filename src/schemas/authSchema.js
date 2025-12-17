import z from "zod";
export const registerSchema = z
  .object({
    username: z.string().min(3, "Username required!"),
    email: z.string().email("Invalid email"),
    password: z.string().min(8, "Pasword too short"),
    confirmPassword: z.string().min(8, "ConfirmPassword too short"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Password dont match",
    path: ["confirmPassword"],
  });

export const loginSchema = z.object({
  email: z.string().email("Invaild email"),
  password: z.string().min(5, "PAssword too short "),
});
