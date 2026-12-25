import { z } from "zod";

export const updateUserStatusSchema = z.object({
    params: z.object({
        target_user_id: z.uuid({ error: "ID de usuário inválido" })
    })
    .strict(),

    body: z.object({
        active: z.boolean({ error: "O campo 'active' é obrigatório e deve ser true ou false" })
    })
    .strict()
});