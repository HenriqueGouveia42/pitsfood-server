import { z } from "zod";

export const updateStoreNameSchema = z.object({
    body: z.object({
        // Mesmos limites da entidade Store
        new_name: z
            .string({ error: "O nome da loja é obrigatório e deve ser texto" })
            .trim()
            .min(3, { error: "O nome da loja deve ter no mínimo 3 caracteres" })
            .max(100, { error: "O nome da loja deve ter no máximo 100 caracteres" })
    })
    .strict()
});
