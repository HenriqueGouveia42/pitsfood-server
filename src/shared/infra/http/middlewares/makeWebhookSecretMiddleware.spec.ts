import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import express from 'express';
import type { Server } from 'node:http';
import type { AddressInfo } from 'node:net';
import { makeWebhookSecretMiddleware } from './makeWebhookSecretMiddleware.js';
import { globalErrorMiddleware } from './globalErrorMiddleware.js';

const SECRET = 'secret-de-teste-com-mais-de-32-caracteres';

describe('makeWebhookSecretMiddleware', () => {
  let server: Server | undefined;
  const handler = vi.fn();

  // Sobe um Express real, para testar também a resposta do globalErrorMiddleware
  const post = async (expectedSecret: string | undefined, query = '', headers: Record<string, string> = {}) => {
    const app = express();
    app.post('/webhook', makeWebhookSecretMiddleware(expectedSecret), (_req, res) => {
      handler();
      res.status(200).send();
    });
    app.use(globalErrorMiddleware);

    await new Promise<void>((resolve) => { server = app.listen(0, '127.0.0.1', () => resolve()); });
    const { port } = server!.address() as AddressInfo;
    return fetch(`http://127.0.0.1:${port}/webhook${query}`, { method: 'POST', headers });
  };

  beforeEach(() => {
    handler.mockClear();
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    vi.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(async () => {
    vi.restoreAllMocks();
    if (server) await new Promise<void>((resolve) => { server!.close(() => resolve()); });
    server = undefined;
  });

  it('deve aceitar o secret correto no header', async () => {
    const response = await post(SECRET, '', { 'X-Webhook-Secret': SECRET });
    expect(response.status).toBe(200);
    expect(handler).toHaveBeenCalledOnce();
  });

  it('deve aceitar o secret correto na URL', async () => {
    const response = await post(SECRET, `?webhookSecret=${SECRET}`);
    expect(response.status).toBe(200);
    expect(handler).toHaveBeenCalledOnce();
  });

  it.each([
    ['ausente', '', {}],
    ['errado no header', '', { 'X-Webhook-Secret': 'errado' }],
    ['errado na URL', '?webhookSecret=errado', {}],
    ['errado com o mesmo tamanho', '', { 'X-Webhook-Secret': 'x'.repeat(SECRET.length) }],
    ['repetido na URL', `?webhookSecret=${SECRET}&webhookSecret=${SECRET}`, {}],
  ])('deve responder 401 com secret %s', async (_caso, query, headers) => {
    const response = await post(SECRET, query, headers as Record<string, string>);
    expect(response.status).toBe(401);
    expect(await response.json()).toMatchObject({ code: 'INVALID_WEBHOOK_SECRET' });
    expect(handler).not.toHaveBeenCalled();
  });

  it.each([undefined, ''])('deve responder 500 se o secret não estiver configurado (%o)', async (expectedSecret) => {
    const response = await post(expectedSecret, '?webhookSecret=');
    expect(response.status).toBe(500);
    expect(handler).not.toHaveBeenCalled();
  });
});
