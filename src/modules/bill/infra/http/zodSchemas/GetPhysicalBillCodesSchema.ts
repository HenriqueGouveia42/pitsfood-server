import { z } from "zod";

// A rota não recebe entrada: a loja vem do token (req.user.store_id)
export const getPhysicalBillCodesSchema = z.object({
    query: z.object({}).strict()
});
