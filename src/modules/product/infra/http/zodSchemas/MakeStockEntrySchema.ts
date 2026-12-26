import { z } from "zod";

export const makeStockEntrySchema = z.object({
    params: z.object({
        product_id: z.uuid({ error: "ID do produto inválido" })
    })
    .strict(),

    body: z.object({
        entry_stock_quantity: z
            .number({ error: "A quantidade é obrigatória e deve ser um número" })
            .int({ error: "A quantidade deve ser um número inteiro" })
            .min(1, { error: "A quantidade deve ser no mínimo 1" })
            .max(100000000, { error: "A quantidade deve ser no máximo 100.000.000" }),

        // Texto, e não number, para não perder precisão. O valor mínimo é regra do MakeStockEntryUseCase
        unit_cost: z
            .string({ error: "O custo unitário é obrigatório e deve ser texto" })
            .trim()
            .regex(/^(\d+(\.\d*)?|\.\d+)$/, { error: "O custo unitário deve ser um número positivo, com ponto como separador decimal" })
    })
    .strict()
});
