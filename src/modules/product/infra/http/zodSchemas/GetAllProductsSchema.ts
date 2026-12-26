import { z } from "zod";

// A rota não recebe entrada: a loja e o cargo vêm do token (req.user)
export const getAllProductsSchema = z.object({
    query: z.object({}).strict()
});
