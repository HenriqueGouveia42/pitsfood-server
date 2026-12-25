import { z } from "zod";

export const updateUserPasswordSchema = z.object({
    params: z.object({
        target_user_id: z.uuid({ error: "ID de usuário inválido" })
    })
    .strict(),

    body: z.object({
        password: z
            .string({ error: "A senha é obrigatória e deve ser texto" })
            .min(6, { error: "A senha deve ter no mínimo 6 caracteres" })
    })
    .strict()
});