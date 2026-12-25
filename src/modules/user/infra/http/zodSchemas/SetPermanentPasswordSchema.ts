import { z } from "zod";

export const setPermanentPasswordSchema = z.object({
    body: z.object({
        // Sem mínimo de 6: a senha atual pode ser anterior a essa regra
        current_password: z
            .string({ error: "A senha atual é obrigatória" })
            .min(1, { error: "A senha atual não pode estar vazia" }),

        new_password: z
            .string({ error: "A nova senha é obrigatória" })
            .min(6, { error: "A nova senha deve ter no mínimo 6 caracteres" })
    })
    .strict()
});