import { z } from "zod";

export const forgotPasswordVerifyResetTokenSchema = z.object({
    body: z.object({
        email: z.email({ error: "Informe um email válido" }),

        reset_token: z
            .string({ error: "O código é obrigatório e deve ser texto" })
            .regex(/^\d{6}$/, { error: "O código deve ter exatamente 6 dígitos" }),

        new_password: z
            .string({ error: "A nova senha é obrigatória" })
            .min(6, { error: "A nova senha deve ter no mínimo 6 caracteres" })
    })
    .strict()
});