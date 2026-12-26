import { z } from "zod";

export const sendEmailAgainSchema = z.object({
    body: z.object({
        email: z.email({ error: "Informe um email válido" })
    })
    .strict()
});
