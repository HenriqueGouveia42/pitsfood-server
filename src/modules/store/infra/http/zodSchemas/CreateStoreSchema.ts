import { z } from "zod";

export const createStoreSchema = z.object({
    body: z.object({

        // Mesmos limites da entidade Store
        name: z
            .string({ error: "O nome da loja é obrigatório e deve ser texto" })
            .trim()
            .min(3, { error: "O nome da loja deve ter no mínimo 3 caracteres" })
            .max(100, { error: "O nome da loja deve ter no máximo 100 caracteres" }),

        cnpj: z
            .string({message: "CNPJ precisa ser uma string"})
            .min(5, {message: "CNPJ com poucos digitos"})
            .nullable(),

        affiliate_id: z
            .uuid({ error: "ID do afiliado inválido" })
            .nullable()
            .optional()

    }).strict()
})