import { z } from "zod";

export const loginIntoStoreSchema = z.object({
    body: z.object({
        store_id_to_login: z.uuid({ error: "ID da loja inválido" })
    })
    .strict()
});
