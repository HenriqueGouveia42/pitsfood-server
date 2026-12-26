import { z } from "zod";

export const checkPaymentStatusSchema = z.object({
    params: z.object({
        invoice_id: z.uuid({ error: "ID da fatura inválido" })
    })
    .strict()
});
