import { z } from "zod";

export const updateUserNameSchema = z.object({
    params: z.object({
        target_user_id: z.uuid({ error: "ID de usuário inválido" })
    })
    .strict(),

    body: z.object({
        name: z
            .string({ error: "O nome é obrigatório e deve ser texto" })
            .trim()
            .min(3, { error: "O nome deve ter no mínimo 3 caracteres" })
            .max(50, { error: "O nome deve ter no máximo 50 caracteres" })
    })
    .strict()
});