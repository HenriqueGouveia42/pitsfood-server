import { z } from "zod";

// Na URL tudo chega como texto: o schema valida, converte para number e aplica os valores padrão
export const getPaginatedSalesSchema = z.object({
    query: z.object({
        page: z
            .string({ error: "O parâmetro 'page' deve ser informado uma única vez" })
            .trim()
            .regex(/^\d+$/, { error: "A página deve conter apenas números" })
            .transform(Number)
            .refine((page) => page > 0, { error: "A página deve ser maior que 0" })
            .default(1),

        // Mesmo teto do GetPaginatedSalesUsecase
        limit: z
            .string({ error: "O parâmetro 'limit' deve ser informado uma única vez" })
            .trim()
            .regex(/^\d+$/, { error: "O limite deve conter apenas números" })
            .transform(Number)
            .refine((limit) => limit >= 1 && limit <= 100, { error: "O limite deve estar entre 1 e 100" })
            .default(15)
    })
    .strict()
});
