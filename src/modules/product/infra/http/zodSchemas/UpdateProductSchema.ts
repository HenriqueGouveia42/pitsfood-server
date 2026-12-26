import { z } from "zod";

export const updateProductSchema = z.object({
    params: z.object({
        product_id: z.uuid({ error: "ID do produto inválido" })
    })
    .strict(),

    // Mesmos limites do CreateProductSchema e da entidade Product
    body: z.object({
        name: z
            .string({ error: "O nome deve ser texto" })
            .trim()
            .min(3, { error: "O nome deve ter no mínimo 3 caracteres" })
            .max(100, { error: "O nome deve ter no máximo 100 caracteres" })
            .optional(),

        unit_price_in_reais: z
            .number({ error: "O preço deve ser um número" })
            .min(0, { error: "O preço não pode ser negativo" })
            .max(1000000, { error: "O preço deve ser no máximo 1.000.000" })
            .optional(),

        active: z
            .boolean({ error: "O campo 'active' deve ser true ou false" })
            .optional()
    })
    .strict()
    // Impede requisição vazia (body {})
    .refine((data) => Object.values(data).some((value) => value !== undefined), {
        error: "É necessário enviar ao menos um campo para atualização (name, unit_price_in_reais ou active)"
    })
});
