import { z } from "zod";

export const loginSchema = z.object({
    // Sem .strict(): toda requisição traz outros headers (host, user-agent, etc.)
    headers: z.object({
        "x-device-id": z
            .string({ error: "A identificação do dispositivo (x-device-id) é obrigatória" })
            .min(1, { error: "A identificação do dispositivo não pode estar vazia" })
            .max(40, { error: "A identificação do dispositivo deve ter no máximo 40 caracteres" })
    }),

    body: z.object({
        email: z
            .email({ error: "O email é obrigatório" })
            .min(1, { message: "O username não pode estar vazio" }),

        password: z
            .string({ error: "A senha é obrigatória" })
            .min(1, { message: "A senha não pode estar vazia" })
    })
    .strict() // Segurança: não aceita campos extras (ex: tentar injetar "isAdmin": true)
});