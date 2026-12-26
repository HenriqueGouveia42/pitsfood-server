import { z } from "zod";

// O arquivo não passa por aqui: é tratado pelo multer e pelo ensureFileUploadedMiddleware
export const updateProductIconSchema = z.object({
    params: z.object({
        product_id: z.uuid({ error: "ID do produto inválido" })
    })
    .strict()
});
