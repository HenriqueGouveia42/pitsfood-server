import { z } from "zod";

// A rota não recebe entrada: a loja e o usuário vêm do token (req.user)
export const getStoreDataSchema = z.object({
    query: z.object({}).strict()
});
