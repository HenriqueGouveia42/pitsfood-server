import { z } from "zod";

export const confirmRegistrationSchema = z.object({
    body: z.object({
        email: z.email({ error: "Informe um email válido" }),

        verificationCode: z
            .string({ error: "O código é obrigatório e deve ser texto" })
            .regex(/^\d{6}$/, { error: "O código deve ter exatamente 6 dígitos" })
    })
    .strict()
});
