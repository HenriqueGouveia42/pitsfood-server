import { z } from "zod";

// Parâmetros de /:bill_id/items/:bill_item_id
export const billItemParamsSchema = z.object({
    params: z.object({
        bill_id: z.uuid({ error: "ID da comanda inválido" }),
        bill_item_id: z.uuid({ error: "ID do item inválido" })
    })
    .strict()
});
