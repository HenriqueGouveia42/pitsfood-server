import { z } from "zod";

export const unauthorizeDeviceSchema = z.object({
    params: z.object({
        user_id_target: z.uuid({ error: "ID de usuário inválido" }),

        device_id: z
            .string({ error: "O ID do dispositivo é obrigatório" })
            .min(1, { error: "O ID do dispositivo não pode estar vazio" })
            .max(40, { error: "O ID do dispositivo deve ter no máximo 40 caracteres" })
    })
    .strict()
});