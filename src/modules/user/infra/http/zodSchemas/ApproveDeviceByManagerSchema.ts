import { z } from "zod";

export const approveDeviceByManagerSchema = z.object({
    body: z.object({
        target_user_id: z.uuid({ error: "ID de usuário inválido" }),

        device_id: z
            .string({ error: "O ID do dispositivo é obrigatório" })
            .min(1, { error: "O ID do dispositivo não pode estar vazio" })
            .max(40, { error: "O ID do dispositivo deve ter no máximo 40 caracteres" }),

        device_name: z
            .string({ error: "O nome do dispositivo é obrigatório" })
            .min(1, { error: "O nome do dispositivo não pode estar vazio" })
            .max(40, { error: "O nome do dispositivo deve ter no máximo 40 caracteres" })
    })
    .strict()
});