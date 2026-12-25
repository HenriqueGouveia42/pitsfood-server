import { z } from "zod";

export const confirmDeviceSchema = z.object({
    // Sem .strict(): toda requisição traz outros headers (host, user-agent, etc.)
    headers: z.object({
        "x-device-id": z
            .string({ error: "A identificação do dispositivo (x-device-id) é obrigatória" })
            .min(1, { error: "A identificação do dispositivo não pode estar vazia" })
            .max(40, { error: "A identificação do dispositivo deve ter no máximo 40 caracteres" })
    }),

    body: z.object({
        code: z
            .string({ error: "O código é obrigatório e deve ser texto" })
            .regex(/^\d{6}$/, { error: "O código deve ter exatamente 6 dígitos" }),

        device_name: z
            .string({ error: "O nome do dispositivo deve ser texto" })
            .optional()
    })
    .strict()
});