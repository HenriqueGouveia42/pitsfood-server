import { z } from "zod";

export const simulateSubscriptionPaymentSchema = z.object({
    body: z.object({
        invoice_id: z.uuid({ error: "ID da fatura inválido" })
    })
    .strict()
});
