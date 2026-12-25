import { timingSafeEqual } from "node:crypto";
import type { Request, Response, NextFunction } from "express";
import { AppError } from "../../../errors/AppError.js";

/*
    Autentica as chamadas do webhook da AbacatePay.

    O secret definido na criação do webhook chega em toda entrega, com o mesmo valor, em dois lugares:
    no header 'X-Webhook-Secret' e na URL (?webhookSecret=).

    Documentação: https://docs.abacatepay.com/pages/notificacoes/seguranca
*/

// Comparação em tempo constante: não revela, pelo tempo de resposta, quantos caracteres bateram
function safeEqual(received: string, expected: string): boolean {
    const receivedBuffer: Buffer = Buffer.from(received, "utf8");
    const expectedBuffer: Buffer = Buffer.from(expected, "utf8");

    return receivedBuffer.length === expectedBuffer.length && timingSafeEqual(receivedBuffer, expectedBuffer);
}

export function makeWebhookSecretMiddleware(expectedSecret: string | undefined){

    return function webhookSecretMiddleware(
        request: Request,
        response: Response,
        next: NextFunction
    ): void {

        // Sem o secret configurado, recusa tudo. É 500, e não 401, porque a falha é do servidor
        if (!expectedSecret) {
            console.error("[Webhook] ABACATE_PAY_WEBHOOK_SECRET não configurado: chamada recusada.");
            return next(new AppError("Webhook não configurado no servidor.", 500, "WEBHOOK_SECRET_NOT_CONFIGURED"));
        }

        const receivedSecret: unknown = request.headers["x-webhook-secret"] ?? request.query.webhookSecret;

        if (typeof receivedSecret !== "string" || !safeEqual(receivedSecret, expectedSecret)) {
            // Nunca logar o valor recebido
            console.warn("[Webhook] Chamada recusada: secret ausente ou inválido.");
            return next(new AppError("Webhook não autorizado.", 401, "INVALID_WEBHOOK_SECRET"));
        }

        return next();
    }
}
