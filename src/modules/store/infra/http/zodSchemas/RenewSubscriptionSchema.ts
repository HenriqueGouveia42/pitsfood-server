import { z } from "zod";

// A rota não recebe entrada: a loja e o usuário vêm do token (req.user), e o plano é o atual da loja
export const renewSubscriptionSchema = z.object({
    query: z.object({}).strict(),

    // Opcional: sem body na requisição, o Express deixa req.body undefined
    body: z.object({}).strict().optional()
});
