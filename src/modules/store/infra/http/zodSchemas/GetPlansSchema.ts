import { z } from "zod";

// A rota não recebe entrada: devolve a configuração fixa dos planos
export const getPlansSchema = z.object({
    query: z.object({}).strict()
});
