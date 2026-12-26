import type { Request, Response, NextFunction } from "express";
import { AppError } from "../../../errors/AppError.js";

/*
    Garante que o arquivo chegou. Deve vir DEPOIS do multer em 'middlewares'.

    Não dá para fazer isso no schema Zod: no SecureRouteBuilder ele roda antes do multer,
    quando req.file ainda não existe.
*/
export function ensureFileUploadedMiddleware(
    request: Request,
    response: Response,
    next: NextFunction
): void {
    if (!request.file) {
        return next(new AppError("Nenhum arquivo de imagem foi enviado.", 400, "MISSING_FILE"));
    }

    return next();
}
