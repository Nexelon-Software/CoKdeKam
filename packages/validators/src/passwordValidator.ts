import { z } from "zod/v4";

const PASSWORD_MIN_LENGTH = 8;

export const passwordSchema = z
  .string()
  .min(PASSWORD_MIN_LENGTH, {
    message: `Heslo musí mať aspoň ${PASSWORD_MIN_LENGTH} znakov`,
  })
  .refine((val) => /[A-Z]/.test(val), {
    message: "Heslo musí obsahovať aspoň jedno veľké písmeno",
  })
  .refine((val) => /\d/.test(val), {
    message: "Heslo musí obsahovať aspoň jednu číslicu",
  });

export const signUpPasswordSchema = z
  .object({
    password: passwordSchema,
    repeatPassword: z.string().min(1, { message: "Zopakujte heslo" }),
  })
  .refine((data) => data.password === data.repeatPassword, {
    message: "Heslá sa musia zhodovať",
    path: ["repeatPassword"],
  });

export type TPasswordValidator = z.infer<typeof passwordSchema>;
export type TSignUpPasswordValidator = z.infer<typeof signUpPasswordSchema>;
