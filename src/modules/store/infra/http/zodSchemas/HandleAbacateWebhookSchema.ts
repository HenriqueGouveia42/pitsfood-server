import { z } from "zod";

/*
    Schema tolerante de propósito, diferente das outras rotas:

    - Sem .strict(): a AbacatePay pode adicionar campos novos ao payload.
    - Só valida o que o use case usa: ela não reenvia o evento depois de um 400,
      então recusar por um campo sem uso faria perder um pagamento real.

    Documentação: https://docs.abacatepay.com/pages/webhooks/events/transparent
*/
export const handleAbacateWebhookSchema = z.object({
    body: z.looseObject({
        event: z
            .string({ error: "O evento é obrigatório" })
            .min(1, { error: "O evento não pode estar vazio" }),

        data: z.looseObject({
            transparent: z.looseObject({
                id: z
                    .string({ error: "O ID da transação é obrigatório" })
                    .min(1, { error: "O ID da transação não pode estar vazio" }),

                status: z.string({ error: "O status da transação é obrigatório" })
            }, { error: "A transação é obrigatória" })
        }, { error: "Os dados do evento são obrigatórios" })
    }, { error: "O corpo da requisição é obrigatório" })
});
