import { z } from "zod";

// O arquivo não passa por aqui: é tratado pelo multer e pelo ensureFileUploadedMiddleware
export const updateStoreIconSchema = z.object({
    query: z.object({}).strict()
});
