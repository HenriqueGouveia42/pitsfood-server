import { z } from "zod";

// A rota não recebe entrada: o usuário vem do token (req.user)
export const listMyStoresSchema = z.object({
    query: z.object({}).strict()
});
